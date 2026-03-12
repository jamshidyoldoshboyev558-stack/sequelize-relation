const User = require('./userModel');
const Profile = require('./profileModel');
const Course = require('./courseModel');
const Student = require('./studentModel');
const Post = require('./postModel');

// User -- Profile 
User.hasOne(Profile, {
    foreignKey: 'userId',
    onDelete: 'CASCADE'
});

Profile.belongsTo(User, {
    foreignKey: 'userId',
});

// User --> Post 1:N
User.hasMany(Post, {
    foreignKey: 'userId',
    onDelete: 'CASCADE'
});
Post.belongsTo(User, {
    foreignKey: 'userId'
});
// Student <--> Course M:N

Student.belongsToMany(Course, {
    through: 'StudentCourses',
    foreignKey: 'studentId',
    otherKey: 'courseId',
    onDelete: 'CASCADE'
});
Course.belongsToMany(Student, {
    through: 'StudentCourses',
    foreignKey: 'courseId',
    otherKey: 'studentId',
    onDelete: 'CASCADE'
});

module.exports = {
    User,
    Profile,
    Course,
    Student,
    Post
};