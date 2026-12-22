import db from '../../app/models/modrels.js';

async function up({ context: QueryInterface }) {
  if (db.Painting) {
    await db.Painting.bulkCreate([
      {
        "id": 1,
        "title": "Csillagos éjszaka",
        "artist": "Vincent van Gogh",
        "creation_year": 1889,
        "medium": "olajfestmény"
      },
      {
        "id": 2,
        "title": "A Mona Lisa",
        "artist": "Leonardo da Vinci",
        "creation_year": 1503,
        "medium": "olajfestmény"
      },
      {
        "id": 3,
        "title": "Az Önarckép",
        "artist": "Rembrandt",
        "creation_year": 1660,
        "medium": "olajfestmény"
      },
      {
        "id": 4,
        "title": "A szüret",
        "artist": "Munkácsy Mihály",
        "creation_year": 1885,
        "medium": "olajfestmény"
      },
      {
        "id": 5,
        "title": "Tavaszi virágok",
        "artist": "Claude Monet",
        "creation_year": 1873,
        "medium": "olajfestmény"
      }
    ]);
  } else {
    await QueryInterface.bulkInsert('paintings', [

    ]);
  }

}

async function down({ context: QueryInterface }) {
  await QueryInterface.bulkDelete('paintings');
}

export { up, down }
