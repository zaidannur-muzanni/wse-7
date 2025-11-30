let members = require('../data/members');

// GET semua anggota
exports.getAllMembers = (req, res) => {
  res.status(200).json({
    status: "success",
    data: members
  });
};

// GET anggota by ID
exports.getMemberById = (req, res) => {
  const id = parseInt(req.params.id);
  const member = members.find(m => m.id === id);
  if (!member) {
    return res.status(404).json({
      status: "fail",
      message: "Member not found"
    });
  }
  res.status(200).json({
    status: "success",
    data: member
  });
};

// POST tambah anggota baru
exports.createMember = (req, res) => {
  const { name, role, joinedAt } = req.body;
  if (!name || !role || !joinedAt) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'name', 'role', dan 'joinedAt' wajib diisi"
    });
  }

  const newMember = {
    id: members.length + 1,
    name,
    role,
    joinedAt
  };

  members.push(newMember);
  res.status(201).json({
    status: "success",
    data: newMember
  });
};

// PUT update anggota
exports.updateMember = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, role, joinedAt } = req.body;
  const member = members.find(m => m.id === id);

  if (!member) {
    return res.status(404).json({
      status: "fail",
      message: "Member not found"
    });
  }

  if (!name || !role || !joinedAt) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'name', 'role', dan 'joinedAt' wajib diisi"
    });
  }

  member.name = name;
  member.role = role;
  member.joinedAt = joinedAt;

  res.status(200).json({
    status: "success",
    data: member
  });
};

// DELETE anggota
exports.deleteMember = (req, res) => {
  const id = parseInt(req.params.id);
  const index = members.findIndex(m => m.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Member not found"
    });
  }

  members.splice(index, 1);
  res.status(204).send();
};

// /api/info
exports.getInfo = (req, res) => {
  res.status(200).json({
    author: "Zaidannur Muzanni",
    nim: "230104040225",
    resource: "members",
    message: "RESTful API UTS Web Service Engineering"
  });
};