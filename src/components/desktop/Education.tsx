import React from 'react';

export const Education: React.FC = () => {
  return (
    <div className="p-6 h-full overflow-y-auto text-foreground">
      <h2 className="text-2xl font-bold mb-4">Education</h2>
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">Bachelor of Science in Computer Science</h3>
          <p className="text-muted-foreground">University of Technology, 2018 - 2022</p>
          <p className="mt-1">Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems, Artificial Intelligence.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">High School Diploma</h3>
          <p className="text-muted-foreground">Central High School, 2014 - 2018</p>
        </div>
      </div>
    </div>
  );
};