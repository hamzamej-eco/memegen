// Simple storage wrapper using localStorage
const storage = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, value);
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  },
  get: (key) => {
    try {
      const value = localStorage.getItem(key);
      return Promise.resolve({ value });
    } catch (error) {
      return Promise.reject(error);
    }
  },
  delete: (key) => {
    try {
      localStorage.removeItem(key);
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  },
  list: (prefix) => {
    try {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix)) {
          keys.push(key);
        }
      }
      return Promise.resolve({ keys });
    } catch (error) {
      return Promise.reject(error);
    }
  }
};

export default storage;
