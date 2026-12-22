import { DataTypes } from 'sequelize';

async function up({context: QueryInterface}) {
  await QueryInterface.createTable('paintings', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    title: { type: DataTypes.STRING,  allowNull: false  },
    artist: { type: DataTypes.STRING,  allowNull: true  },
    creation_year: { type: DataTypes.INTEGER,  allowNull: true  },
    medium: { type: DataTypes.STRING,  allowNull: true  },
    createdAt: { type: DataTypes.DATE },
    updatedAt: { type: DataTypes.DATE }    
  });
}

async function down({context: QueryInterface}) {
  await QueryInterface.dropTable('paintings');
}

export { up, down }
