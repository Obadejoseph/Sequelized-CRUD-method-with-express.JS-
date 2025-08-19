'use strict';
const {
  Model,
  UUIDV4,
  DataTypes
} = require('sequelize');
const sequelize = require('../database/database');



  class Artiste extends Model {  }
  Artiste.init({
  id: {
        allowNull: false,
       
        primaryKey: true,
        defaultValue:UUIDV4,
        type: DataTypes.UUID
      },
      name: {
        type: DataTypes.STRING,
         allowNull: false,
      },
      genre: {
        type: DataTypes.STRING,
         allowNull: false,
      },
      gender: {
        type: DataTypes.ENUM(['male','female']),
         allowNull: false,
      },
      is_married: {
        type: DataTypes.STRING,
         allowNull: false,
      },
      record_label: {
        type: DataTypes.STRING,
         allowNull: false,
      },
      country: {
        type: DataTypes.STRING, 
        allowNull: false,
      }}, {
    sequelize,
    modelName: 'Artiste',
    timestamps: true,
  });
  module.exports= Artiste;
