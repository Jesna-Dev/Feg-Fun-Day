export const teams = [
  { name: "Team A", emoji: "🎄", tint: "from-[#fde6e8] to-white", members: ["Stuart S Paul", "Tonal Mathew", "Arikumar S", "Manoj Hari", "Jithumol Shaji", "Nuhman P A", "Subhash Narayanan", "Vinod B Nair", "Muhammad Ziyan"] },
  { name: "Team B", emoji: "🎁", tint: "from-[#e4f3e6] to-white", members: ["Honey Johny", "Athul M Krishna", "Anu P A", "Anaswara Raj C", "Adheena Ramesh", "Ajithlal K L", "Rishad Thengilan", "Bindu Bhauleyan", "Subodhitha R"] },
  { name: "Team C", emoji: "⛄", tint: "from-[#e3effb] to-white", members: ["Swathi R", "Sandeep M S", "Sreekumar P S", "Varsha Nair", "Krijesh M T", "Vasif Abdulla P", "Aswathy S Kumar", "Sidharth P", "Kshema Shylan"] },
  { name: "Team D", emoji: "🔔", tint: "from-[#fdf3d4] to-white", members: ["Muhammad Swalahudheen C V", "Sherin Fathima", "Anoop MV", "Rithin Roy NB", "Gautham A", "Infantina Emlyn James", "Seethal Thankachan", "Anoop George", "Rahul Raj"] },
];

export const allMembers = teams.flatMap((t) => t.members);

// Which team a name belongs to (case-insensitive), if any.
export function teamOf(name: string) {
  const n = name.trim().toLowerCase();
  return teams.find((t) => t.members.some((m) => m.toLowerCase() === n))?.name;
}
