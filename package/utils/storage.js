import AsyncStorage from "@react-native-async-storage/async-storage"

/**
 * Save a value to AsyncStorage
 * @param {string} key - The key to store data under
 * @param {any} value - The value to save (will be stringified)
 */
export const saveData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value)
    await AsyncStorage.setItem(key, jsonValue)
    // console.log(`[Storage] Saved ${key}`)
  } catch (error) {
    console.error(`[Storage] Error saving ${key}:`, error)
  }
}

/**
 * Retrieve a value from AsyncStorage
 * @param {string} key - The key to fetch data from
 * @returns {Promise<any|null>} - Parsed object or null if not found
 */
export const getData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key)
    return jsonValue != null ? JSON.parse(jsonValue) : null
  } catch (error) {
    console.error(`[Storage] Error getting ${key}:`, error)
    return null
  }
}

/**
 * Remove a specific key from AsyncStorage
 * @param {string} key
 */
export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key)
    // console.log(`[Storage] Removed ${key}`)
  } catch (error) {
    console.error(`[Storage] Error removing ${key}:`, error)
  }
}

/**
 * Clear all data in AsyncStorage
 */
export const clearStorage = async () => {
  try {
    await AsyncStorage.clear()
    // console.log("[Storage] Cleared all data")
  } catch (error) {
    console.error("[Storage] Error clearing storage:", error)
  }
}
