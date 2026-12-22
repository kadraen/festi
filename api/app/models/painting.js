import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Painting = sequelize.define('paintings', {
    title: { type: DataTypes.STRING,  allowNull: false  },
    artist: { type: DataTypes.STRING,  allowNull: true  },
    creation_year: { type: DataTypes.INTEGER,  allowNull: true  },
    medium: { type: DataTypes.STRING,  allowNull: true  },
}, {
    timestamps: true,
    freezeTableName: true
})

export default Painting
