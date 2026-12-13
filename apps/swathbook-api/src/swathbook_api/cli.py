# Entry point for the "swathbook-api" command (see [project.scripts])
import uvicorn


def run() -> None:
    # An import string (not the app object) is required for reload to work
    uvicorn.run("swathbook_api.main:app", host="127.0.0.1", port=8000, reload=True)
