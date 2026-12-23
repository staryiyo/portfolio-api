const Profile = require('../models/profileModel');

const parseId = (req) => Number(req.params.id);

const getAllProfiles = (req, res) => {
  res.status(200).json(Profile.getAll());
};

const getProfile = (req, res) => {
  const id = parseId(req);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Profile id must be an integer' });
  }
  const profile = Profile.getById(id);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json(profile);
};

const createProfile = (req, res) => {
  const profile = Profile.create(req.body);
  res.status(201).json(profile);
};

const updateProfile = (req, res) => {
  const id = parseId(req);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Profile id must be an integer' });
  }
  const profile = Profile.update(id, req.body);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json(profile);
};

const deleteProfile = (req, res) => {
  const id = parseId(req);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Profile id must be an integer' });
  }
  const deleted = Profile.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json({ message: 'Profile deleted successfully' });
};

module.exports = { getAllProfiles, getProfile, createProfile, updateProfile, deleteProfile };