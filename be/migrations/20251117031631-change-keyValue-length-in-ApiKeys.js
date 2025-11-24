'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 'ApiKeys' adalah nama tabel, sesuaikan jika berbeda
    await queryInterface.changeColumn('ApiKeys', 'keyValue', { 
      type: Sequelize.STRING(64), // Ubah ke 64 (atau minimal 32)
      allowNull: false,
      // unique: true // Sebaiknya kolom key juga unik
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Logika untuk rollback jika diperlukan
    // Misalnya, kembalikan ke VARCHAR(16) jika itu ukuran lamanya
    await queryInterface.changeColumn('ApiKeys', 'keyValue', {
      type: Sequelize.STRING, // Sesuaikan dengan ukuran LAMA Anda
      allowNull: false, 
    });
  }
};