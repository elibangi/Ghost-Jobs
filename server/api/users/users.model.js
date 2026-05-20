import { v4 as uuidv4 } from 'uuid';

class User {
  users = [];

  find() {
    // Returns a list of all users
    return this.users;
  }

  findById(userId) {
    // Find user by Id
    // Returns user, or null if not present
    var currUser = this.users.filter(function(user){
        if (user.id == userId){
            return true;
        }
    });
  
    if (currUser.length == 1){
        return currUser[0];
    } else {
        return null;
    }
  }

  create(user) {
    // Create a new user
    // Return created user
    // Generate the id and overwrite any id that may be present in user
    const id = uuidv4();
    user.id = id;

    if (!user.name || typeof (user.name) != "string") {
        return null;
    } else if (!user.username || typeof (user.username) != "string") {
        return null;
    } else if (typeof(user.email) != "string") {
        return null;
    } else {
        this.users.push(user);
    }
    return user;
  }

  findOneAndUpdate(user) {
    // Find user and update
    // If user does not exist, create it using Id provided
    // Return true if user was updated, false if user was created
    const index = this.users.map(function(user){
        return user.id;
    }).indexOf(user.id);

    if (index === -1) {
        this.users.push(user);
        return false;
    }
    this.users[index] = user;
    return true;
  }

  remove(userId) {
    // Remove user if exists with the Id provided
    // Return true if removed
    // Return false if did user not exist
    const index = this.users.map(function(user){
        return user.id;
    }).indexOf(userId);

    if (index === -1) {
        return false;
    }
    this.users.splice(index, 1);
    return true;
  }
}

export default new User();
