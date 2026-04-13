import React from 'react';
import { Users, Star, Trophy } from 'lucide-react';

interface TeamListProps {
  teamMembers: Array<{ name: string; specialty: string; experience: string; icon?: string; }>; 
}

const TeamList = (props: TeamListProps) => {
  const teamMembers = props.teamMembers || [];
  return (
    <section className="py-12 px-4 md:py-16">
      <h2 className="text-4xl font-bold text-gray-900 mb-8">Meet Our Expert Trainers</h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member, index) => {
          const IconComponent = member.icon ? iconMap[member.icon] : Users;
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <IconComponent className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
              <p className="text-gray-600">{member.specialty}</p>
              <p className="text-gray-500">Experience: {member.experience}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TeamList;