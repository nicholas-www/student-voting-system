import Candidate from "../models/candidate.model.js";
import { shuffle } from "../utils/shuffle.js";

const MIN_CANDIDATES = 2;
const MAX_CANDIDATES = 5;

// takes an array of candidates and registers them.
export const registerCandidates = async (req, res, next) => {
  try {
    const { position, students } = req.body;

    if (!position || !Array.isArray(students)) {
      return res.status(400).json({ msg: "Required: [position, students[]]" });
    }

    if (students.length < MIN_CANDIDATES || students.length > MAX_CANDIDATES) {
      return res.status(400).json({
        msg: `A position needs between ${MIN_CANDIDATES} and ${MAX_CANDIDATES} candidates`,
      });
    }

    // check for duplicates. Set.size counts unique elements
    // if Set.size and Array.length are equal it means nothing was dropped from the set (and there are no duplicates)
    if (new Set(students).size !== students.length) {
      return res.status(400).json({ msg: "Duplicate student in list" });
    }

    // has this position already been registered?
    const existing = await Candidate.countDocuments({ position });
    if (existing > 0) {
      return res.status(409).json({ msg: `${position} already has candidates registered` });
    }


    // validate students before saving to db
    const docs = [];
    for (const userId of students) {
      const user = await getUserById(userId);
      if (!user) return res.status(404).json({ msg: "User not found!", data: userId });
      if (user.role !== "student") {
        return res.status(400).json({ msg: "Only students can be candidates", data: userId });
      }
      docs.push({ userId: user._id, position });
    }

    // numbers 1..N, shuffled, one per candidate
    const numbers = shuffle(Array.from({ length: docs.length }, (_, i) => i + 1));
    docs.forEach((doc, i) => (doc.ballotNumber = numbers[i]));

    const candidates = await Candidate.insertMany(docs);
    res.status(201).json({ msg: "Candidates registered.", data: { candidates } });
  } catch (err) {
    next(err);
  }
};