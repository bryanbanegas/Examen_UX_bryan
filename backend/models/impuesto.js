const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Impuesto = sequelize.define("Impuesto",{
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    razon: {
        type: DataTypes.STRING
    },
    cantidad: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    pagado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
},{
    tableName: "Impuesto",
    timestamps: false
});

module.exports = Impuesto;