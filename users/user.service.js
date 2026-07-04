const user2Model = require("./user.model");
const postModel = require("../posts/post.model");

exports.getAllUsers2 = async (query) => {
  const filter = {};
  if ("fullName" in query) {
    filter["fullName"] = new RegExp(`^${query.fullName}`, "i");
  }
  if ("email" in query) {
    filter["email"] = new RegExp(`^${query.email}`, "i");
  }

  const users = await user2Model
    .find(filter)
    .populate("blogs", "title content");
  return users;
};

exports.getUserById2 = async (id) => {
  const user = await user2Model.findById(id).populate("blogs", "title content");
  return user;
};

exports.deleteUserById2 = async (id) => {
  const user = await user2Model.findById(id);
  if (!user) return null;

  await postModel.deleteMany({ author: id });

  await user2Model.findByIdAndDelete(id);
  return user;
};
