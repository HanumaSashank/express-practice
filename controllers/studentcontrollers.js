import { student } from "../models/student.js";

export async function addstudent(req, res) {
  const record = req.body;
  await student.create(record);
  res.send("Student added");
}

export async function getstudentdetails(req, res) {
  const studentid = req.params.studentid;
  console.log(studentid);
  const record = await student.findAll({
    where: {
      studentId: studentid,
    },
  });
  res.json(record);
}
export async function updatestudentdetails(req, res) {
  const studentid = req.params.studentid;
  const record = req.body;
  await student.update(record, {
    where: {
      studentId: studentid,
    },
  });
  res.send("Student details updated");
}

export async function deletestudent(req, res) {
  const studentid = req.params.studentid;
  await student.destroy({
    where: {
      studentId: studentid,
    },
  });
  res.send("Student deleted");
}

export async function getallstudentdetails(req, res) {
  const record = await student.findAll();
  res.json(record);
}
