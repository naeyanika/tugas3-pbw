// API Service untuk load data dari JSON file
const DataService = {
  async loadData() {
    try {
      const response = await fetch('./data/dataBahanAjar.json');
      if (!response.ok) {
        throw new Error('Failed to load data');
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error loading data:', error);
      throw error;
    }
  }
};
