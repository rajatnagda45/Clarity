from unittest.mock import AsyncMock, Mock
from uuid import uuid4

import pytest
from llama_index.core.schema import NodeWithScore, TextNode

from src.schemas.content import MindMap, MindMapNode
from src.services.generation import service


@pytest.mark.asyncio
async def test_mindmap_uses_filtered_source_passages_without_summarizing(monkeypatch):
    notebook_id, document_id, user_id, content_id = (uuid4() for _ in range(4))
    generation = service.GenerationService.__new__(service.GenerationService)
    generation.settings = Mock()
    generation.gen_llm = Mock()
    generation.engine = Mock(aquery=AsyncMock())
    generation.mindmap_retriever = Mock()
    generation.mindmap_retriever.retrieve.return_value = [
        NodeWithScore(node=TextNode(text="Solar panels produce electricity.")),
        NodeWithScore(node=TextNode(text="Batteries store excess electricity.")),
    ]
    expected = MindMap(root=MindMapNode(label="Solar energy"))
    generate = AsyncMock(return_value=expected)
    update_content = AsyncMock()
    monkeypatch.setattr(service, "get_langfuse_client", lambda: None)
    monkeypatch.setattr(service, "NotebookRepository", Mock(return_value=Mock(get_notebook=AsyncMock(return_value=True))))
    monkeypatch.setattr(service, "ContentRepository", Mock(return_value=Mock(update_content=update_content)))
    monkeypatch.setattr(service, "MindMapGenerator", Mock(return_value=Mock(generate=generate)))

    result = await generation.generate_content(
        session=AsyncMock(),
        content_type="mindmap",
        notebook_id=notebook_id,
        document_ids=[document_id],
        user_id=user_id,
        content_id=content_id,
    )

    assert result == expected
    generation.engine.aquery.assert_not_awaited()
    query = generation.mindmap_retriever.retrieve.call_args.args[0]
    assert {item.key: item.value for item in query.filters.filters} == {
        "metadata.user_id": str(user_id),
        "metadata.notebook_id": str(notebook_id),
        "metadata.document_id": str(document_id),
    }
    generate.assert_awaited_once_with(
        context="Solar panels produce electricity.\n\nBatteries store excess electricity."
    )
    assert update_content.call_args.kwargs["status"] == service.ProcessingStatus.COMPLETED
