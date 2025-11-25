'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    // First ensure Delhi exists in Cities
    await queryInterface.bulkInsert("Cities", [
      {
        id: 10,
        name: "Delhi",
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], { ignoreDuplicates: true });

    await queryInterface.bulkInsert("Airports", [
      {
        name: "Indira Gandhi International Airport",
        code: "DEL",
        address: "New Delhi",
        cityId: 10, // Delhi (just inserted above)
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Chhatrapati Shivaji Maharaj International Airport",
        code: "BOM",
        address: "Mumbai",
        cityId: 3, // Mumbai
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Kempegowda International Airport",
        code: "BLR",
        address: "Bengaluru",
        cityId: 4, // Bangalore
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Rajiv Gandhi International Airport",
        code: "HYD",
        address: "Shamshabad",
        cityId: 5, // Hyderabad
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Chennai International Airport",
        code: "MAA",
        address: "Meenambakkam",
        cityId: 6, // Chennai
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Netaji Subhas Chandra Bose International Airport",
        code: "CCU",
        address: "Dum Dum",
        cityId: 7, // Kolkata
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Pune Airport",
        code: "PNQ",
        address: null,
        cityId: 8, // Pune
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Sardar Vallabhbhai Patel International Airport",
        code: "AMD",
        address: "Ahmedabad",
        cityId: 9, // Ahmedabad
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Jaipur International Airport",
        code: "JAI",
        address: null,
        cityId: 1, // Jaipur
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Lal Bahadur Shastri International Airport",
        code: "VNS",
        address: "Varanasi",
        cityId: 2, // Varanasi
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Airports", null, {});
  }
};
