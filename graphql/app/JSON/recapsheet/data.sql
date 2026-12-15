-- PostgreSQL Data Insert Script
-- Students and Heads Table Data

create table head
	(hid			numeric(4,0),
	 headname		varchar(20),
	 total			numeric(3,0),
	 primary key (hid)
	);

create table student
	(regno			varchar(7),
	 name			varchar(50) not null,
	 primary key (regno)
	);

insert into head values
(1, 'Quiz 1', 5),
(2, 'Quiz 2', 5),
(3, 'Assig. 1', 5),
(4, 'Assig. 2', 5),
(5, 'Final 1', 35),
(6, 'Mid Term 1', 25),
(7, 'Project 1', 15),
(8, 'CP 1', 5);

insert into student values
('1712218', 'Aadesh Kumar'),
('1712219', 'Ajay Kumar'),
('1712220', 'Anosha Riaz'),
('1712221', 'Arbaz Khan Afridi'),
('1712222', 'Basit Raza'),
('1712223', 'Danish Kumar Lohana'),
('1712224', 'Dawood Hussain'),
('1712225', 'Deepak Kumar'),
('1712226', 'Eliza John Chohan'),
('1712227', 'Filza Fareed Khan'),
('1712228', 'Hamza Ahmed Siddiqui'),
('1712229', 'Mirza Abdul Rehman Baig'),
('1712230', 'Muhammad Ali'),
('1712231', 'Muhammad Ali Saeed Motiwala'),
('1712232', 'Muhammad Iftikhar Khan'),
('1712233', 'Muhammad Ihraz Uddin'),
('1712234', 'Muhammad Inshal Kamran'),
('1712235', 'Muhammad Owais Khan'),
('1712236', 'Muhammad Shaheem Khan'),
('1712237', 'Muhammad Sufyan Rangoonwala'),
('1712239', 'Muhammad Wasif Memon'),
('1712242', 'Saad Tariq'),
('1712243', 'Saad Uddin Ahmed'),
('1712244', 'Sanjana Jhambia'),
('1712245', 'Shahnoor Ahmed Khan'),
('1712246', 'Shahzaib Sher Ali Muradani'),
('1712247', 'Suraksha Amar'),
('1712248', 'Syed Saqlain Shah'),
('1712249', 'Syed Shoaib Ali Kazmi'),
('1712250', 'Talal Abbas Jafri'),
('1712251', 'Tazeen Fatima'),
('1712252', 'Umer Nasir'),
('1712253', 'Umer Rehman'),
('1712254', 'Usama Ibrahim'),
('1712255', 'Zahara Quresh'),
('1712256', 'Zohair Mustafa Bhagat'),
('1712264', 'Dhanesh Kumar Lohana'),
('1712296', 'Abdul Rauf');
