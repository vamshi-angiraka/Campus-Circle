from fastapi.testclient import TestClient
from src.main import app


def test_list_colleges_returns_200():
    client = TestClient(app)
    response = client.get("/api/v1/colleges")
    assert response.status_code == 200
    assert isinstance(response.json(), list)
