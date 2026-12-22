# Endpoints

* /api/paintings

## The paintings endpoints

| Endpoint | Method | Auth | Description |
| - | - | - | - |
| /paintings | GET | No | Get paintings |
| /paintings | POST | No | Create new painting |
| /paintings/:id | GET | No | Get a painting |
| /paintings/:id | PUT | No | Update a painting |
| /paintings/:id | DELETE | No | Delete a painting |

### Get paintings

* Endpoint: /api/paintings

### Create painting

* Method: POST
* Endpoint: /api/paintings

Example painting:

```json
{
    "title":"Csillagos éjszaka",
    "artist":"Vincent van Gogh",
    "creation_year":1889,
    "medium":"olajfestmény"
}
```

### Get one painting

* Method: GET

* Endpoint: /api/paintings/:id

### Update painting

* Method: PUT

* Endpoint: /api/paintings/:id

Example painting:

```json
{
    "title":"Csillagos éjszaka",
    "artist":"Vincent van Gogh",
    "creation_year":1889,
    "medium":"olajfestmény"
}
```

### Delete painting

Method: DELETE

* Endpoint: /api/paintings/:id
