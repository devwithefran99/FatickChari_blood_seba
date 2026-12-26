import { BLOOD_GROUPS, type BloodGroup } from "./constants";

const antigens = (group: BloodGroup) => group.replace("-", "").replace("O", "").split("");

/** Red cells are safe when the donor has no antigen the recipient lacks. */
export const donorsFor = (recipient: BloodGroup) =>
  BLOOD_GROUPS.filter((donor) =>
    antigens(donor).every((antigen) => antigens(recipient).includes(antigen)),
  );
