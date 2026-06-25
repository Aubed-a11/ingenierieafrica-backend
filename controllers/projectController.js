import Project from '../models/Project.js';

// ✅ GET ALL
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération' });
  }
};

// ✅ GET ONE
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);

    if (!project)
      return res.status(404).json({ error: 'Projet non trouvé' });

    res.json(project);
  } catch (err) {
    res.status(500).json({ error: 'Erreur' });
  }
};

// ✅ ADD
export const addProject = async (req, res) => {
  try {
    const { title, description, date } = req.body;

    const newProject = await Project.create({
      title,
      description,
      date,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : ''
    });

    res.json(newProject);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout' });
  }
};

// 🔥 DELETE RÉEL
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);

    if (!project)
      return res.status(404).json({ error: 'Projet non trouvé' });

    await project.destroy();

    res.json({ message: 'Projet supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression' });
  }
};

// 🔥 UPDATE RÉEL
export const updateProject = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const project = await Project.findByPk(req.params.id);

    if (!project) {
      return res.status(404).json({ error: "Projet non trouvé" });
    }

    const updatedData = {
      title: req.body.title || project.title,
      description: req.body.description || project.description,
      date: req.body.date || project.date,
      imageUrl: req.file
        ? `/uploads/${req.file.filename}`
        : project.imageUrl
    };

    await project.update(updatedData);

    res.json({ message: "Projet modifié", project });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur modification" });
  }
};