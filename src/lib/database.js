import { supabase } from './supabaseClient';

// Database functions for user data

/**
 * Create a new user record in the database
 * @param {Object} userData - User information object
 * @param {string} userData.name - User's name
 * @param {string} userData.email - User's email
 * @param {string} userData.phone - User's phone number
 * @param {string} [userData.image_url] - User's image URL (optional)
 * @returns {Promise<Object>} User record with ID
 */
export const createUser = async (userData) => {
  try {
    const { data, error } = await supabase
      .from('arbooth')
      .insert([
        {
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          image_url: userData.image_url || null
        }
      ])
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error creating user:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get user by email (for checking if user exists)
 * @param {string} email - User's email
 * @returns {Promise<Object>} User record or null
 */
export const getUserByEmail = async (email) => {
  try {
    const { data, error } = await supabase
      .from('arbooth')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error) {
      console.error('Supabase error:', error.message, error.code, error.details);
      throw error;
    }
    return { success: true, data };
  } catch (error) {
    console.error('Error getting user by email:', error.message || error);
    return { success: false, error: error.message };
  }
};

/**
 * Update user's image URL
 * @param {string} userId - User ID
 * @param {string} imageUrl - Image URL to set
 * @returns {Promise<Object>} Updated user record
 */
export const updateUserImageUrl = async (userId, imageUrl) => {
  try {
    const { data, error } = await supabase
      .from('arbooth')
      .update({ image_url: imageUrl })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error updating user image URL:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get user by ID
 * @param {string} userId - User ID
 * @returns {Promise<Object>} User record
 */
export const getUserById = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('arbooth')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error getting user by ID:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Create user or get existing user by email
 * @param {Object} userData - User information object
 * @returns {Promise<Object>} User record (existing or newly created)
 */
export const createOrGetUser = async (userData) => {
  try {
    // First check if user exists
    const existing = await getUserByEmail(userData.email);
    if (existing.success && existing.data) {
      return { success: true, data: existing.data, isNew: false };
    }

    // Create new user
    const created = await createUser(userData);
    if (created.success) {
      return { success: true, data: created.data, isNew: true };
    }

    return created;
  } catch (error) {
    console.error('Error in createOrGetUser:', error);
    return { success: false, error: error.message };
  }
};
