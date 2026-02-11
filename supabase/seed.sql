-- Seed Subjects
-- Computer Science (CS)
insert into public.subjects (name, code, branch, semester) values
  ('Digital Logic', 'CS301', 'Computer Science', 3),
  ('Data Structures', 'CS302', 'Computer Science', 3),
  ('Discrete Math', 'CS303', 'Computer Science', 3),
  ('Object Oriented Prog', 'CS304', 'Computer Science', 3),
  ('Operating Systems', 'CS401', 'Computer Science', 4),
  ('Algorithms', 'CS402', 'Computer Science', 4),
  ('Computer Arch', 'CS403', 'Computer Science', 4),
  ('Databases', 'CS501', 'Computer Science', 5),
  ('Computer Networks', 'CS502', 'Computer Science', 5),
  ('Machine Learning', 'CS601', 'Computer Science', 6),
  ('Artificial Intelligence', 'CS602', 'Computer Science', 6),
  ('Compiler Design', 'CS603', 'Computer Science', 6),
  ('Software Engineering', 'CS604', 'Computer Science', 6),
  ('Web Development', 'CS701', 'Computer Science', 7),
  ('Cloud Computing', 'CS702', 'Computer Science', 7),
  ('Cyber Security', 'CS703', 'Computer Science', 7),
  ('Big Data Analytics', 'CS704', 'Computer Science', 7),
  ('Deep Learning', 'CS801', 'Computer Science', 8),
  ('Blockchain Technology', 'CS802', 'Computer Science', 8);

-- Electronics (ECE)
insert into public.subjects (name, code, branch, semester) values
  ('Analog Circuits', 'EC301', 'Electronics', 3),
  ('Signals & Systems', 'EC302', 'Electronics', 3),
  ('Network Theory', 'EC303', 'Electronics', 3),
  ('Microprocessors', 'EC401', 'Electronics', 4),
  ('Communication Sys', 'EC402', 'Electronics', 4),
  ('Control Systems', 'EC403', 'Electronics', 4),
  ('Digital Signal Processing', 'EC501', 'Electronics', 5),
  ('VLSI Design', 'EC502', 'Electronics', 5),
  ('Embedded Systems', 'EC601', 'Electronics', 6),
  ('Antenna & Wave Propagation', 'EC602', 'Electronics', 6),
  ('Wireless Communication', 'EC701', 'Electronics', 7),
  ('IoT Systems', 'EC702', 'Electronics', 7);

-- Mechanical (ME)
insert into public.subjects (name, code, branch, semester) values
  ('Thermodynamics', 'ME301', 'Mechanical', 3),
  ('Fluid Mechanics', 'ME302', 'Mechanical', 3),
  ('Strength of Materials', 'ME303', 'Mechanical', 3),
  ('Heat Transfer', 'ME401', 'Mechanical', 4),
  ('Manufacturing Processes', 'ME402', 'Mechanical', 4),
  ('Theory of Machines', 'ME403', 'Mechanical', 4),
  ('Machine Design', 'ME501', 'Mechanical', 5),
  ('CAD/CAM', 'ME502', 'Mechanical', 5),
  ('Automobile Engineering', 'ME601', 'Mechanical', 6),
  ('Robotics', 'ME602', 'Mechanical', 6);

-- Civil (CE)
insert into public.subjects (name, code, branch, semester) values
  ('Solid Mechanics', 'CE301', 'Civil', 3),
  ('Surveying', 'CE302', 'Civil', 3),
  ('Building Materials', 'CE303', 'Civil', 3),
  ('Structural Analysis', 'CE401', 'Civil', 4),
  ('Geotechnical Engineering', 'CE402', 'Civil', 4),
  ('Hydraulics', 'CE403', 'Civil', 4),
  ('Transportation Engineering', 'CE501', 'Civil', 5),
  ('Environmental Engineering', 'CE502', 'Civil', 5),
  ('Concrete Technology', 'CE601', 'Civil', 6),
  ('Construction Management', 'CE602', 'Civil', 6);

-- Electrical (EE)
insert into public.subjects (name, code, branch, semester) values
  ('Circuit Theory', 'EE301', 'Electrical', 3),
  ('Electrical Machines', 'EE302', 'Electrical', 3),
  ('Electromagnetic Theory', 'EE303', 'Electrical', 3),
  ('Power Systems', 'EE401', 'Electrical', 4),
  ('Power Electronics', 'EE402', 'Electrical', 4),
  ('Electrical Measurements', 'EE403', 'Electrical', 4),
  ('High Voltage Engineering', 'EE501', 'Electrical', 5),
  ('Switchgear & Protection', 'EE502', 'Electrical', 5);

-- Mathematics (MA)
insert into public.subjects (name, code, branch, semester) values
  ('Engineering Mathematics I', 'MA101', 'Mathematics', 1),
  ('Engineering Mathematics II', 'MA102', 'Mathematics', 2),
  ('Probability & Statistics', 'MA201', 'Mathematics', 2),
  ('Numerical Methods', 'MA301', 'Mathematics', 3),
  ('Linear Algebra', 'MA302', 'Mathematics', 3);

-- Physics (PH)
insert into public.subjects (name, code, branch, semester) values
  ('Engineering Physics', 'PH101', 'Physics', 1),
  ('Applied Physics', 'PH102', 'Physics', 2);

-- Chemistry (CH)
insert into public.subjects (name, code, branch, semester) values
  ('Engineering Chemistry', 'CH101', 'Chemistry', 1),
  ('Environmental Science', 'CH102', 'Chemistry', 2);
