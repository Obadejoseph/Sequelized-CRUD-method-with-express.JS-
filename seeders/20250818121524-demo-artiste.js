const {randomUUID: uuid} = require("crypto");
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Artistes', [
      {
        id:uuid(),
        Name: 'John doe',
       gender: 'male',
       genre: 'pop',
        country: 'unknown',
        is_married: false,
        record_label: 'DBA Music',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Artistes', null, {});
  },
};