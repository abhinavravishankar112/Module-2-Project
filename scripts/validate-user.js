const User = require('../models/user.model');

const runValidationTest = async () => {
  const validUser = new User({
    name: 'BeatHub Listener',
    email: 'listener@beathub.com',
    age: 25,
    favoriteGenre: 'Hip-Hop'
  });

  const invalidUser = new User({
    name: 'A',
    email: 'not-an-email',
    age: 9,
    favoriteGenre: 'This genre name is intentionally made very very very very long'
  });

  try {
    await validUser.validate();
    console.log('Valid user: PASSED');
  } catch (error) {
    console.error('Valid user: FAILED', error.message);
  }

  try {
    await invalidUser.validate();
    console.error('Invalid user: FAILED (should not pass)');
  } catch (error) {
    const messages = Object.values(error.errors).map((item) => item.message);
    console.log('Invalid user: PASSED (validation errors caught)');
    console.log(messages);
  }
};

runValidationTest();
