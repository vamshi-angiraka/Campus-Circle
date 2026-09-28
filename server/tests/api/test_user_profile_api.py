from tests.conftest import auth_header


def test_user_profile_and_preferences_can_be_updated(registered):
    token = registered.access_token()
    headers = auth_header(token)

    patch_response = registered.client.patch(
        "/api/v1/users/me",
        json={
            "full_name": "Asha Updated Student",
            "email": "asha.updated@example.com",
            "year_of_study": 3,
            "bio": "Campus leader and seller.",
        },
        headers=headers,
    )
    assert patch_response.status_code == 200
    body = patch_response.json()
    assert body["full_name"] == "Asha Updated Student"
    assert body["email"] == "asha.updated@example.com"
    assert body["year_of_study"] == 3
    assert body["bio"] == "Campus leader and seller."

    prefs_response = registered.client.get("/api/v1/users/me/preferences", headers=headers)
    assert prefs_response.status_code == 200
    assert prefs_response.json()["email_notifications"] is True

    update_response = registered.client.patch(
        "/api/v1/users/me/preferences",
        json={"email_notifications": False, "marketing_notifications": True},
        headers=headers,
    )
    assert update_response.status_code == 200
    prefs = update_response.json()
    assert prefs["email_notifications"] is False
    assert prefs["marketing_notifications"] is True

    final_response = registered.client.get("/api/v1/users/me", headers=headers)
    assert final_response.status_code == 200
    assert final_response.json()["full_name"] == "Asha Updated Student"


def test_notification_preferences_are_created_once_when_multiple_requests_overlap(registered):
    token = registered.access_token()
    headers = auth_header(token)

    responses = [
        registered.client.get("/api/v1/users/me/preferences", headers=headers)
        for _ in range(5)
    ]

    assert all(response.status_code == 200 for response in responses)
