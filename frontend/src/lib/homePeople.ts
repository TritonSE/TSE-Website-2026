import { getMemberImages } from "./memberImages";
import { memberImageKey } from "./memberImageKey";
import { allMembers, type Member, type Role } from "./people";

export interface HomeGridMember {
  name: string;
  src: string;
}

/** Matches the desktop mosaic in PeopleGrid. */
const GRID_SIZE = 50;

const isPvp = (role: Role) => role === "President" || role.startsWith("VP ");
const isExec = (role: Role) =>
  role.includes("Lead") || role.includes("Manager");

function currentRole(person: Member): Role {
  return person.roles[person.roles.length - 1];
}

function isFillerRole(role: Role): boolean {
  return (
    role === "Designer" ||
    role === "Developer" ||
    role.split(", ").some((part) => part.startsWith("TEST "))
  );
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function toGridMember(
  person: Member,
  images: Record<string, string>,
): HomeGridMember | undefined {
  const src = images[memberImageKey(person.id)];
  return src ? { name: person.name, src } : undefined;
}

/**
 * All current PVP and exec, once each, plus enough random current designers,
 * developers, and TEST members to fill the mosaic. No repeats. Shuffled so
 * each refresh places them in different cells.
 */
export function getHomeGridMembers(): HomeGridMember[] {
  const images = getMemberImages();

  const board = allMembers.filter((person) => {
    const role = currentRole(person);
    return isPvp(role) || isExec(role);
  });
  const boardIds = new Set(board.map((person) => person.id));

  const boardMembers = board.flatMap((person) => {
    const member = toGridMember(person, images);
    return member ? [member] : [];
  });

  const fillers = shuffle(
    allMembers.filter(
      (person) => !boardIds.has(person.id) && isFillerRole(currentRole(person)),
    ),
  )
    .flatMap((person) => {
      const member = toGridMember(person, images);
      return member ? [member] : [];
    })
    .slice(0, Math.max(0, GRID_SIZE - boardMembers.length));

  return shuffle([...boardMembers, ...fillers]);
}
