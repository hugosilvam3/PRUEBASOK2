import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://posgrados-dinamico.preview.emergentagent.com').rstrip('/')


@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Maestrías endpoints ----------
class TestMaestrias:
    def test_list_maestrias(self, api):
        r = api.get(f"{BASE_URL}/api/maestrias", timeout=15)
        assert r.status_code == 200
        body = r.json()
        assert body["success"] is True
        assert isinstance(body["data"], list)
        assert len(body["data"]) == 8
        first = body["data"][0]
        for k in ["pk", "nombre_maestria", "modalidad", "ofertada", "cohortes_inscripcion_abierta"]:
            assert k in first
        assert isinstance(first["cohortes_inscripcion_abierta"], list)
        assert "valor_programa" in first["cohortes_inscripcion_abierta"][0]

    def test_get_maestria_103(self, api):
        r = api.get(f"{BASE_URL}/api/maestrias/103", timeout=15)
        assert r.status_code == 200
        d = r.json()
        assert d["pk"] == 103
        assert "ENSEÑANZA DEL ESPAÑOL" in d["nombre_maestria"]

    def test_get_maestria_not_found(self, api):
        r = api.get(f"{BASE_URL}/api/maestrias/9999", timeout=15)
        assert r.status_code == 404


# ---------- Contacto endpoints ----------
class TestContacto:
    def test_create_contacto_ok(self, api):
        payload = {
            "nombre": "TEST_Juan Perez",
            "email": "test_juan@example.com",
            "telefono": "0999999999",
            "maestria_interes": "MAESTRÍA EN ADMINISTRACIÓN DE EMPRESAS",
            "mensaje": "Quiero más información",
        }
        r = api.post(f"{BASE_URL}/api/contacto", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        d = r.json()
        assert "id" in d and isinstance(d["id"], str)
        assert "timestamp" in d
        assert d["nombre"] == payload["nombre"]
        assert d["email"] == payload["email"]

        # Verify persisted in list
        r2 = api.get(f"{BASE_URL}/api/contacto", timeout=15)
        assert r2.status_code == 200
        items = r2.json()
        assert isinstance(items, list)
        assert any(it.get("id") == d["id"] for it in items)
        # Ensure no _id from Mongo leaked
        for it in items:
            assert "_id" not in it

    def test_create_contacto_invalid_email(self, api):
        payload = {
            "nombre": "TEST_Bad",
            "email": "not-an-email",
            "mensaje": "x",
        }
        r = api.post(f"{BASE_URL}/api/contacto", json=payload, timeout=15)
        assert r.status_code == 422

    def test_create_contacto_missing_required(self, api):
        r = api.post(f"{BASE_URL}/api/contacto", json={"nombre": "x"}, timeout=15)
        assert r.status_code == 422
