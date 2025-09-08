from typing import Optional


def extract_text_from_pdf_bytes(file_bytes: bytes) -> str:
    """Extract text from a PDF given its raw bytes using PyMuPDF.
    If PyMuPDF is unavailable at runtime, raise ImportError with guidance.
    """
    try:
        import fitz  # PyMuPDF
    except Exception as exc:  # pragma: no cover
        raise ImportError(
            "PyMuPDF (fitz) is required for PDF extraction. Install with 'pip install pymupdf'"
        ) from exc

    text_parts = []
    with fitz.open(stream=file_bytes, filetype="pdf") as doc:
        for page in doc:
            text_parts.append(page.get_text())
    return "\n".join(text_parts)

