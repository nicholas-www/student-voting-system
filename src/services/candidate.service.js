import Candidate from "../models/candidate.model.js";

export const createNewCandidate = async ({
  userId,
  position,
  ballotNumber,
}) => {
  const candidate = await Candidate.create({
    userId,
    position,
    ballotNumber,
  });

  return candidate;
};
