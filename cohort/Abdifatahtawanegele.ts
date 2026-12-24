interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Abdifatah Tawane Gele",
  location: "Nairobi, Kenya",
  goals: ["build full-stack apps", "get better at TypeScript", "ship a real project"],
  githubUrl: "https://github.com/Abdifatahtawanegele",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(me));