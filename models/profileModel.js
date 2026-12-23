let profiles = [
  { id: 1, name: 'Ali Test', email: 'ali@example.com', title: 'Backend Developer', bio: 'Loves Node.js' },
  { id: 2, name: 'Dana Test', email: 'dana@example.com', title: 'UI Designer', bio: 'Works with Figma' }
];

let nextId = 3;

const getAll = () => profiles;

const getById = (id) => profiles.find((p) => p.id === id);

const create = (data) => {
  const profile = {
    id: nextId++,
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio
  };
  profiles.push(profile);
  return profile;
};

const update = (id, data) => {
  const profile = getById(id);
  if (!profile) return null;
  profile.name = data.name;
  profile.email = data.email;
  profile.title = data.title;
  profile.bio = data.bio;
  return profile;
};

const remove = (id) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;
  profiles.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };