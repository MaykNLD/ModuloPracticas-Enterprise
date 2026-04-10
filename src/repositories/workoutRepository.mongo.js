const Workout = require('../models/Workout');
const { v4: uuidv4 } = require('uuid');

const getAll = () => Workout.find({});

const getOne = (id) => Workout.findOne({ id });

const create = (data) => new Workout({ ...data, id: uuidv4() }).save();

const update = (id, changes) =>
    Workout.findOneAndUpdate(
        { id },
        { $set: { ...changes, updatedAt: new Date() } },
        { new: true }
    );

const remove = (id) => Workout.findOneAndDelete({ id });

const countDocuments = () => Workout.countDocuments();

const seedMany = (data) => Workout.insertMany(data);

module.exports = { getAll, getOne, create, update, remove, countDocuments, seedMany };
