'use strict';

const { Op } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    await queryInterface.bulkInsert("Airplanes", [
      {
        modelNumber: 'boeing188',
        capacity: 120,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        modelNumber: "boeing430",
        capacity: 200,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        modelNumber: "boeing737",
        capacity: 160,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        modelNumber: "boeing747",
        capacity: 416,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        modelNumber: "boeing777",
        capacity: 396,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        modelNumber: "boeing787-dreamliner",
        capacity: 248,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        modelNumber: "airbus320",
        capacity: 150,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        modelNumber: "airbus330",
        capacity: 277,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        modelNumber: "airbus340",
        capacity: 275,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        modelNumber: "airbus350-xwb",
        capacity: 350,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ]);

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Airplanes', {
      [Op.or]: [
        { modelNumber: "boeing188" },
        { modelNumber: "boeing430" },
        { modelNumber: "boeing737" },
        { modelNumber: "boeing747" },
        { modelNumber: "boeing777" },
        { modelNumber: "boeing787-dreamliner" },
        { modelNumber: "airbus320" },
        { modelNumber: "airbus330" },
        { modelNumber: "airbus340" },
        { modelNumber: "airbus350-xwb" }
      ]
    });
  }
};
