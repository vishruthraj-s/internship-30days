
let students = [
    { id: 1, name: 'Arun', course: 'Computer Science' },
    { id: 2, name: 'Priya', course: 'Information Technology' }
];

// GET all students
exports.getAll = (req, res) => {
    res.status(200).json(students);
};

// GET student by ID
exports.getById = (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            error: 'Student not found'
        });
    }

    res.status(200).json(student);
};

// CREATE student
exports.create = (req, res) => {
    const { name, course } = req.body;

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof course !== 'string' ||
        !course.trim()
    ) {
        return res.status(400).json({
            error: 'Valid name and course are required'
        });
    }

    const student = {
        id: Date.now(),
        name: name.trim(),
        course: course.trim()
    };

    students.push(student);

    res.status(201).json(student);
};

// UPDATE student
exports.update = (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            error: 'Student not found'
        });
    }

    const { name, course } = req.body;

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof course !== 'string' ||
        !course.trim()
    ) {
        return res.status(400).json({
            error: 'Valid name and course are required'
        });
    }

    student.name = name.trim();
    student.course = course.trim();

    res.status(200).json(student);
};

// DELETE student
exports.remove = (req, res) => {
    const studentId = Number(req.params.id);

    const studentExists = students.some(
        s => s.id === studentId
    );

    if (!studentExists) {
        return res.status(404).json({
            error: 'Student not found'
        });
    }

    students = students.filter(
        s => s.id !== studentId
    );

    res.status(204).send();
};
