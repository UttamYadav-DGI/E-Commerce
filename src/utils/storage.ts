export const loadStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(`freshmart_${key}`);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error loading localStorage key "${key}":`, error);
    return defaultValue;
  }
};

export const saveStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(`freshmart_${key}`, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving localStorage key "${key}":`, error);
  }
};
