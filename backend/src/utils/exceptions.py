class ClarityError(Exception):
    """Base exception for all Clarity errors."""

    pass


class DocumentProcessingError(ClarityError):
    """Raised when document processing fails."""

    pass


class YoutubeProcessingError(ClarityError):
    """Raised when YouTube processing fails."""

    pass


class EmbeddingError(ClarityError):
    """Raised when embedding generation fails."""

    pass


class VectorStoreError(ClarityError):
    """Raised when vector store operations fail."""

    pass


class LLMError(ClarityError):
    """Raised when LLM operations fail."""

    pass


class ValidationError(ClarityError):
    """Raised when validation fails."""

    pass


class FileValidationError(ValidationError):
    """Raised when file validation fails."""

    pass


class FileSizeError(FileValidationError):
    """Raised when file size exceeds limit."""

    pass


class FileTypeError(FileValidationError):
    """Raised when file type is not supported."""

    pass


class RAGError(ClarityError):
    """Raised when RAG pipeline fails."""

    pass


class RetrievalError(RAGError):
    """Raised when retrieval fails."""

    pass


class IngestionError(ClarityError):
    """Raised when document ingestion fails."""

    pass


class ChunkingError(IngestionError):
    """Raised when document chunking fails."""

    pass


class AudioProcessingError(ClarityError):
    """Raised when audio processing fails."""

    pass


class TranscriptionError(AudioProcessingError):
    """Raised when transcription fails."""

    pass


class TTSError(AudioProcessingError):
    """Raised when text-to-speech fails."""

    pass


class PodcastGenerationError(ClarityError):
    """Raised when podcast generation fails."""

    pass


class DatabaseError(ClarityError):
    """Raised when database operations fail."""

    pass


class CacheError(ClarityError):
    """Raised when cache operations fail."""

    pass


class ConfigurationError(ClarityError):
    """Raised when configuration is invalid or missing."""

    pass


class RateLimitError(ClarityError):
    """Raised when rate limit is exceeded."""

    pass


class AuthenticationError(ClarityError):
    """Raised when authentication fails."""

    pass


class AuthorizationError(ClarityError):
    """Raised when authorization fails."""

    pass
