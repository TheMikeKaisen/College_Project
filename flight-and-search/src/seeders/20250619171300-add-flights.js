'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.bulkInsert('Flights', [

      // --- DEL → BOM ---
      {
        flightNumber: "AI 401",
        airplaneId: 15,
        departureAirportId: "DEL",
        arrivalAirportId: "BOM",
        departureTime: new Date("2025-12-01T06:40:00"),
        arrivalTime: new Date("2025-12-01T09:10:00"),
        boardingGate: "A5",
        price: 5600,
        totalSeats: 350,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        flightNumber: "6E 104",
        airplaneId: 12,
        departureAirportId: "DEL",
        arrivalAirportId: "BOM",
        departureTime: new Date("2025-12-02T18:45:00"),
        arrivalTime: new Date("2025-12-02T21:30:00"),
        boardingGate: "B2",
        price: 5100,
        totalSeats: 150,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- BLR → JAI ---
      {
        flightNumber: "G8 511",
        airplaneId: 8,
        departureAirportId: "BLR",
        arrivalAirportId: "JAI",
        departureTime: new Date("2025-12-03T14:30:00"),
        arrivalTime: new Date("2025-12-03T17:20:00"),
        boardingGate: "B3",
        price: 4700,
        totalSeats: 160,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        flightNumber: "UK 212",
        airplaneId: 9,
        departureAirportId: "BLR",
        arrivalAirportId: "JAI",
        departureTime: new Date("2025-12-04T10:15:00"),
        arrivalTime: new Date("2025-12-04T13:00:00"),
        boardingGate: "C1",
        price: 4900,
        totalSeats: 416,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- MAA → DEL ---
      {
        flightNumber: "AI 703",
        airplaneId: 11,
        departureAirportId: "MAA",
        arrivalAirportId: "DEL",
        departureTime: new Date("2025-12-05T09:30:00"),
        arrivalTime: new Date("2025-12-05T12:20:00"),
        boardingGate: "A9",
        price: 5000,
        totalSeats: 248,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- DEL → JAI ---
      {
        flightNumber: "SG 404",
        airplaneId: 6,
        departureAirportId: "DEL",
        arrivalAirportId: "JAI",
        departureTime: new Date("2025-12-06T13:00:00"),
        arrivalTime: new Date("2025-12-06T15:10:00"),
        boardingGate: "C3",
        price: 3600,
        totalSeats: 120,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        flightNumber: "6E 905",
        airplaneId: 7,
        departureAirportId: "DEL",
        arrivalAirportId: "JAI",
        departureTime: new Date("2025-12-07T17:10:00"),
        arrivalTime: new Date("2025-12-07T20:00:00"),
        boardingGate: "D6",
        price: 3700,
        totalSeats: 200,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- BOM → BLR ---
      {
        flightNumber: "AI 822",
        airplaneId: 3,
        departureAirportId: "BOM",
        arrivalAirportId: "BLR",
        departureTime: new Date("2025-12-08T08:00:00"),
        arrivalTime: new Date("2025-12-08T10:20:00"),
        boardingGate: "B1",
        price: 4200,
        totalSeats: 120,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- BLR → MAA ---
      {
        flightNumber: "6E 300",
        airplaneId: 4,
        departureAirportId: "BLR",
        arrivalAirportId: "MAA",
        departureTime: new Date("2025-12-09T11:00:00"),
        arrivalTime: new Date("2025-12-09T12:10:00"),
        boardingGate: "F4",
        price: 2600,
        totalSeats: 222,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- CCU → DEL ---
      {
        flightNumber: "AI 556",
        airplaneId: 13,
        departureAirportId: "CCU",
        arrivalAirportId: "DEL",
        departureTime: new Date("2025-12-10T07:50:00"),
        arrivalTime: new Date("2025-12-10T10:40:00"),
        boardingGate: "E2",
        price: 5900,
        totalSeats: 277,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- HYD → BOM ---
      {
        flightNumber: "SG 900",
        airplaneId: 14,
        departureAirportId: "HYD",
        arrivalAirportId: "BOM",
        departureTime: new Date("2025-12-11T16:20:00"),
        arrivalTime: new Date("2025-12-11T18:10:00"),
        boardingGate: "D4",
        price: 4800,
        totalSeats: 275,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- PNQ → DEL ---
      {
        flightNumber: "G8 220",
        airplaneId: 1,
        departureAirportId: "PNQ",
        arrivalAirportId: "DEL",
        departureTime: new Date("2025-12-12T14:00:00"),
        arrivalTime: new Date("2025-12-12T16:15:00"),
        boardingGate: "A7",
        price: 4500,
        totalSeats: 120,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- AMD → CCU ---
      {
        flightNumber: "UK 707",
        airplaneId: 2,
        departureAirportId: "AMD",
        arrivalAirportId: "CCU",
        departureTime: new Date("2025-12-13T06:15:00"),
        arrivalTime: new Date("2025-12-13T09:05:00"),
        boardingGate: "C6",
        price: 6200,
        totalSeats: 200,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // --- VNS → BLR ---
      {
        flightNumber: "AI 910",
        airplaneId: 10,
        departureAirportId: "VNS",
        arrivalAirportId: "BLR",
        departureTime: new Date("2025-12-14T17:30:00"),
        arrivalTime: new Date("2025-12-14T20:00:00"),
        boardingGate: "B8",
        price: 5400,
        totalSeats: 396,
        createdAt: new Date(),
        updatedAt: new Date()
      }

    ]);

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Flights', null, {});
  }
};
