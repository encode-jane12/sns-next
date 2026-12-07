"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import './OfferVerification.css';

export const offerVerificationData = [
  {
    olNo: 'SNSOL0908518',
    name: 'Shaik Ejas',
    title: 'Senior Operations Manager (Electrical)',
    doj: '9 November 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 & 2B',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908521',
    name: 'Vishal Bhoyar',
    title: 'Civil Manager (Execution)',
    doj: '16 November 2026',
    location: 'Ahmedabad',
    project: 'Mumbai–Ahmedabad High-Speed Rail',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908519',
    name: 'Devang Mehta',
    title: 'Senior Project Manager',
    doj: '14 December 2026',
    location: 'Mumbai',
    project: 'Mumbai–Ahmedabad High-Speed Rail',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908520',
    name: 'Madhavan Kannan',
    title: 'Project Manager',
    doj: '12 October 2026',
    location: 'Chennai',
    project: 'Chennai Metro Rail Phase-II Project',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908517',
    name: 'Mohd Tabish',
    title: 'Assistant Quality Manager',
    doj: '23 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908523',
    name: 'Milan Patel',
    title: 'Senior Construction Manager',
    doj: '14 December 2026',
    location: 'Ahmedabad',
    project: 'Mumbai–Ahmedabad High-Speed Rail',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908522',
    name: 'Kartagyakant Tyagi',
    title: 'Deputy Project Manager',
    doj: '19 October 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908529',
    name: 'Vickey Pandey',
    title: 'Project Manager (Execution)',
    doj: '19 October 2026',
    location: 'Bhopal',
    project: 'Bhopal Metro (Bhoj Metro)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908525',
    name: 'Bashayar Thayal Kappanakal',
    title: 'Senior Electrical Engineer',
    doj: '5 October 2026',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Expansion',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908530',
    name: 'Manish Singh',
    title: 'Construction Manager',
    doj: '16 November 2026',
    location: 'Delhi-NCR',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908524',
    name: 'Akash Kumar Malik',
    title: 'Senior Site Engineer',
    doj: '2 November 2026',
    location: 'Bhubaneswar',
    project: 'Cuttack-Bhubaneswar Metro Rail',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908528',
    name: 'Saurabh Tiwari',
    title: 'Infrastructure Expert',
    doj: '23 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908527',
    name: 'Soumyadip Barman',
    title: 'Assistant Project Manager (Mechanical)',
    doj: '23 November 2026',
    location: 'Kolkata',
    project: 'Kolkata Airport Expansion (Phase II)',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908532',
    name: 'Omkar Tiwari',
    title: 'QA/QC Manager Civil',
    doj: '16 November 2026',
    location: 'Bhopal',
    project: 'Bhopal Metro (Bhoj Metro)',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908531',
    name: 'Ram Lingam',
    title: 'Senior Manager QA/QC',
    doj: '16 November 2026',
    location: 'Chennai',
    project: 'Chennai Metro Rail Phase-II',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908526',
    name: 'Bharatesh Khot',
    title: 'Project Manager',
    doj: '16 November 2026',
    location: 'Pune',
    project: 'Pune Metro Expansion (Phase 1 & 2)',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908534',
    name: 'Soumen Middey',
    title: 'Assistant Project Manager',
    doj: '19 October 2026',
    location: 'Kolkata',
    project: 'Kolkata Airport Expansion (Phase II)',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908533',
    name: 'Faizan Khan',
    title: 'Senior Billing Manager',
    doj: '26 October 2026',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase-2',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908535',
    name: 'Raja Mohamed',
    title: 'Project Manager',
    doj: '23 November 2026',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Expansion',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908536',
    name: 'Biswanath Pan',
    title: 'Construction Manager (Mechanical)',
    doj: '21 December 2026',
    location: 'Kolkata',
    project: 'Kolkata Airport Expansion (Phase II)',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908537',
    name: 'Swapnil Kisku',
    title: 'Deputy Project Manager',
    doj: '16 November 2026',
    location: 'Kolkata',
    project: 'Kolkata Airport Expansion (Phase II)',
    status: 'Candidature Cancelled'
  },
  {
    olNo: 'SNSOL0908548',
    name: 'Tarkeshwar Kumar',
    title: 'Mechanical Engineer',
    doj: '26 October 2026',
    location: 'Ranchi',
    project: 'Ranchi Metro Rail',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908569',
    name: 'Arpit kumar',
    title: 'Project Incharge',
    doj: '26 October 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase II',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908570',
    name: 'Sanjay Kumar',
    title: 'Senior Project Manager',
    doj: '2 November 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase II',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908585',
    name: 'Harish Kumar Soni',
    title: 'Project Manager (HSE)',
    doj: '1 December 2026',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase 2 (Orange Line)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908612',
    name: 'Santosh Kumar Singh',
    title: 'Senior Electrical Project Lead Manager',
    doj: '16 November 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908630',
    name: 'Divyapati Sudhakar',
    title: 'Senior Deputy General Manager',
    doj: '28 December 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908631',
    name: 'Talasila Bhargava',
    title: 'Electrical Manager',
    doj: '7 December 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908632',
    name: 'Labalee Sharma',
    title: 'Project Manager (Electrical and Maintenance)',
    doj: '26 October 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908635',
    name: 'Muthu Kumarasamy',
    title: 'Senior Manager (QA/QC)',
    doj: '16 November 2026',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908646',
    name: 'Mohammed Naser Khan',
    title: 'Senior BIM Manager',
    doj: '21 December 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908669',
    name: 'Rajesh Kumar Sarkar',
    title: 'Project Manager Survey',
    doj: '16 November 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908670',
    name: 'Afsar Malik',
    title: 'Senior Civil Engineer',
    doj: '9 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908671',
    name: 'Mansukh Bariya',
    title: 'Senior Maintenance Engineer',
    doj: '14 December 2026',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908672',
    name: 'Kunj Gocher',
    title: 'Manager - Power Supply Traction',
    doj: '18 January 2027',
    location: 'Mumbai',
    project: 'Mumbai–Ahmedabad High-Speed Rail (Bullet Train)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908673',
    name: 'Salman Khan',
    title: 'Senior Executive Engineer',
    doj: '18 January 2027',
    location: 'Varanasi',
    project: 'The Ganga River Elevated Corridor',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908674',
    name: 'Dhinakar',
    title: 'Project Manager',
    doj: '7 December 2026',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908675',
    name: 'Raj Kumar',
    title: 'Deputy Project Manager',
    doj: '7 December 2026',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase 2 (Orange Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908676',
    name: 'Anant Kumar Sharma S',
    title: 'Project Manager',
    doj: '16 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908677',
    name: 'Vighnesh Jamsutkar',
    title: 'Deputy HSE Manager',
    doj: '21 December 2026',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908678',
    name: 'Sandeep Futane',
    title: 'Senior Project Manager',
    doj: '21 December 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908679',
    name: 'Surisetty Satish',
    title: 'Senior Manager - Piping',
    doj: '16 November 2026',
    location: 'Vijaywada',
    project: 'Nagpur-Vijayawada Expressway',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908680',
    name: 'Ankit Kumar',
    title: 'Senior Project Engineer',
    doj: '18 January 2027',
    location: 'Patna',
    project: 'Patna Metro Phase 1 (Underground Network: Line 1 & Line 2)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908681',
    name: 'Sayyed Afzal',
    title: 'Senior Site Engineer Civil',
    doj: '14 December 2026',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908682',
    name: 'Sundar Rajasekar',
    title: 'Project Manager',
    doj: '21 December 2026',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Expansion',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908683',
    name: 'Gorav Gupta',
    title: 'Assistant Manager Planning',
    doj: '16 November 2026',
    location: 'Chandigarh',
    project: 'Chandigarh-Bathinda Expressway',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908684',
    name: 'Akash Varma',
    title: 'Assistant Manager (Quality & Billing)',
    doj: '23 November 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908685',
    name: 'Balaji Shanmugam',
    title: 'Assistant Manager (Quality)',
    doj: '23 November 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908686',
    name: 'Brajendra Singh',
    title: 'Senior Site Engineer',
    doj: '16 November 2026',
    location: 'Bhopal',
    project: 'Bhopal Metro Phase 1 (Blue Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908687',
    name: 'Yogendar Singh',
    title: 'Deputy Project Manager',
    doj: '23 November 2026',
    location: 'Bhopal',
    project: 'Bhopal Metro Phase 1 (Blue Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908688',
    name: 'Rakesh Bhargava',
    title: 'Senior Project Manager (Civil)',
    doj: '7 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908689',
    name: 'Prosenjit Mistry',
    title: 'Civil Site Engineer',
    doj: '9 November 2026',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908690',
    name: 'Maha Prabhu',
    title: 'Senior Project Manager',
    doj: '21 December 2026',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908691',
    name: 'Merwin Sequeira',
    title: 'Project Manager',
    doj: '12 December 2026',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908692',
    name: 'Ashiq Hussain Dar',
    title: 'Assistant Planning Manager',
    doj: '23 November 2026',
    location: 'Srinagar',
    project: 'Srinagar International Airport (Sheikh ul-Alam) Master Expansion',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908693',
    name: 'Sahil Patel',
    title: 'Project Engineer',
    doj: '21 December 2026',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908694',
    name: 'Sonu Kumar Bhagat',
    title: 'Senior Project Engineer',
    doj: '18 January 2027',
    location: 'Gangtok',
    project: 'Rangpo–Gangtok Rail Extension (Phase 2)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908695',
    name: 'Mitul Prajapati',
    title: 'Deputy Manager - Planning & Billing',
    doj: '1 December 2026',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908696',
    name: 'Darshan Patel',
    title: 'Senior Site Engineer (Civil)',
    doj: '9 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908697',
    name: 'Pankaj Kumar',
    title: 'Deputy Project Manager',
    doj: '1 December 2026',
    location: 'Bhopal',
    project: 'Bhopal Metro Phase 1 (Blue Line)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908698',
    name: 'Ramandeep Singh',
    title: 'Project Manager',
    doj: '16 November 2026',
    location: 'Udaipur',
    project: 'NH-48 Kherwara Elevated Corridor',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908699',
    name: 'Mohd Abid Jatu',
    title: 'Assistant Project Manager',
    doj: '23 November 2026',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase 2 (Orange Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908700',
    name: 'Sathish Mani',
    title: 'Project Manager (Electrical)',
    doj: '21 December 2026',
    location: 'Bangalore',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908701',
    name: 'Akhilesh Pareek',
    title: 'Senior Maintenance Engineer',
    doj: '16 November 2026',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase 2 (Orange Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908702',
    name: 'Murugappan A',
    title: 'Deputy Project Manager',
    doj: '21 December 2026',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908703',
    name: 'Subham Sau',
    title: 'Deputy Manager (Safety)',
    doj: '18 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Airport Expansion (Phase II)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908704',
    name: 'Mukesh',
    title: 'Senior Project Manager',
    doj: '16 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908705',
    name: 'Sriram Rajasekar',
    title: 'Senior Engineer MEP',
    doj: '25 January 2027',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908706',
    name: 'Mohd Adil',
    title: 'Project Manager',
    doj: '1 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908707',
    name: 'Mazid Raza',
    title: 'Project Manager (Billing & Execution)',
    doj: '16 November 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908708',
    name: 'Mintu Santra',
    title: 'Assistant Manager (Project)',
    doj: '1 December 2026',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908709',
    name: 'Gowtham Dandu',
    title: 'Senior Manager Operations',
    doj: '18 January 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908710',
    name: 'Shahrayaz Ahmad',
    title: 'Senior Civil Site Engineer',
    doj: '1 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908711',
    name: 'Abhishek Saraswat',
    title: 'Project Manager',
    doj: '1 December 2026',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase 2 (Orange Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908712',
    name: 'Krunal Dhotre',
    title: 'Lead Project Engineer',
    doj: '16 November 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908713',
    name: 'Tadi Ravindra Babu',
    title: 'Project Manager',
    doj: '18 January 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908714',
    name: 'Ankit Chourey',
    title: 'Assistant Project Manager',
    doj: '1 December 2026',
    location: 'Indore',
    project: 'Indore Metro (The Yellow Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908715',
    name: 'Laxmikant Kolakur',
    title: 'Assistant Project Manager (Mechanical)',
    doj: '18 January 2027',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908716',
    name: 'Amol Vilas Thapekar',
    title: 'Senior Site Engineer',
    doj: '16 November 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908717',
    name: 'Praween Kumar Pandey',
    title: 'Assistant Manager Project',
    doj: '28 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908718',
    name: 'Nambaru Ramakrishna',
    title: 'Assistant Project Manager (MEP)',
    doj: '7 December 2026',
    location: 'Visakhapatnam',
    project: 'Visakhapatnam Metro Rail (Phase 1)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908719',
    name: 'L Sagar Deep Goud',
    title: 'QA/QC Manager',
    doj: '23 November 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908720',
    name: 'Pramod Kumar',
    title: 'Project Manager',
    doj: '1 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908721',
    name: 'Nivrutti Bhayaje',
    title: 'Assistant Project Manager',
    doj: '23 November 2026',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908722',
    name: 'Shahbazimam',
    title: 'Senior Site Civil Manager',
    doj: '23 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908723',
    name: 'Sabari Vasan',
    title: 'Senior Project Manager',
    doj: '25 January 2027',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Master Expansion & New Terminal',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908724',
    name: 'Utsav Dhanuka',
    title: 'Civil Manager',
    doj: '16 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908725',
    name: 'B. T. Lingeshwaran',
    title: 'Senior Project Manager (Water)',
    doj: '28 December 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908726',
    name: 'Love Dixit',
    title: 'Senior Site Incharge',
    doj: '23 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908727',
    name: 'Sachin Kumar',
    title: 'Project Manager',
    doj: '23 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908728',
    name: 'Siva Ganesh',
    title: 'Senior Quantity Surveyor',
    doj: '21 December 2026',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908729',
    name: 'Mathisekar P',
    title: 'Deputy Manager ( Electrical )',
    doj: '25 January 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908730',
    name: 'Vemavarapu Yuvaraja',
    title: 'Civil Manager',
    doj: '18 January 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908731',
    name: 'Neelesh Kumar Mishra',
    title: 'Senior Manager (Electrical)',
    doj: '25 January 2027',
    location: 'Jabalpur',
    project: 'Jabalpur Main Railway Station Mega Redevelopment',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908732',
    name: 'Gagan Kushwaha',
    title: 'Senior Project Manager',
    doj: '1 December 2026',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908733',
    name: 'Vimlesh Kumar Patel',
    title: 'Deputy Manager (Electrical)',
    doj: '28 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908734',
    name: 'MD Kaish Raja',
    title: 'Senior Planning Engineer',
    doj: '16 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908735',
    name: 'Krishnamohan Chaurasiya',
    title: 'Senior Engineer (Execution)',
    doj: '16 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908736',
    name: 'Koushik Ghatak',
    title: 'Senior Planning Manager',
    doj: '16 November 2026',
    location: 'Kolkata',
    project: 'Kolkata Airport Expansion (Phase II)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908737',
    name: 'Aravind S',
    title: 'Senior Environmental Manager',
    doj: '25 January 2027',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908738',
    name: 'Prasenjit Sen',
    title: 'Senior Project Manager',
    doj: '25 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Airport Expansion (Phase II)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908739',
    name: 'Sk Md Asgar',
    title: 'Billing Manager',
    doj: '28 December 2026',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908740',
    name: 'Deepak Verma',
    title: 'Senior Manager Civil',
    doj: '23 November 2026',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908741',
    name: 'Kundesh Kumar Rajak',
    title: 'Assistant HSE Manager',
    doj: '25 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908742',
    name: 'Nishant Pandey',
    title: 'Deputy HSE Manager',
    doj: '7 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908743',
    name: 'Mansur Gaha',
    title: 'Senior Manager QA/QC',
    doj: '23 November 2026',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908744',
    name: 'Varish Jamaludin',
    title: 'Deputy Project Manager',
    doj: '7 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908745',
    name: 'Devasheesh Gupta',
    title: 'Project Manager',
    doj: '23 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908746',
    name: 'Jebastin S',
    title: 'QA/QC Assistant Manager (Mechanical)',
    doj: '14 December 2026',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Master Expansion & New Terminal',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908747',
    name: 'Shekhar Singh',
    title: 'Deputy Manager - Project Planning',
    doj: '28 December 2026',
    location: 'Navi Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908748',
    name: 'Bamaniya Naresh',
    title: 'Assistant Electrical Manager',
    doj: '14 December 2026',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908749',
    name: 'Mohammed Basheer km',
    title: 'Deputy Manager (Mechanical)',
    doj: '25 January 2027',
    location: 'Kochi',
    project: 'Kochi Metro Phase 2 (Pink Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908750',
    name: 'Biswajit Dhir',
    title: 'Project Manager – Mechanical Structure',
    doj: '28 December 2026',
    location: 'Rourkela',
    project: 'Rourkela Airport Expansion',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908751',
    name: 'Shekhar Sachan',
    title: 'Assistant Project Manager',
    doj: '1 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908752',
    name: 'Ronit Vikas Patil',
    title: 'Senior Construction Engineer',
    doj: '28 December 2026',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908753',
    name: 'Saurabh Mavjekar',
    title: 'Deputy Electrical Manager',
    doj: '25 November 2026',
    location: 'Mumbai',
    project: 'Mumbai Metro Line 12 (Kalyan–Taloja South Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908754',
    name: 'Abhinav M E',
    title: 'Assistant Manager (EHS)',
    doj: '25 January 2027',
    location: 'Kochi',
    project: 'Kochi Metro Phase 2 (Pink Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908755',
    name: 'Shashank Sharma',
    title: 'Lead Engineer Project',
    doj: '30 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908756',
    name: 'Shobhit Sharma',
    title: 'Project Manager',
    doj: '7 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908757',
    name: 'Rakesh Kumar',
    title: 'Project Manager',
    doj: '7 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908758',
    name: 'Mohammad Hidayatulla',
    title: 'Assistant QA/QC Manager',
    doj: '4 January 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908759',
    name: 'Ravi Kant',
    title: 'Deputy Project Manager (Instrumentation)',
    doj: '25 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908760',
    name: 'Pratap Kumar Sahoo',
    title: 'Lead Mechanical Engineer',
    doj: '30 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908761',
    name: 'Subhasis Manna',
    title: 'Senior Construction Manager',
    doj: '30 November 2026',
    location: 'Kolkata',
    project: 'Kolkata Airport Expansion (Phase II)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908762',
    name: 'Anil Kumar Bhaskar',
    title: 'Assistant Manager Quality',
    doj: '14 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908763',
    name: 'Ankit Kumar Srivastava',
    title: 'Engineering Manager',
    doj: '30 November 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908764',
    name: 'Praveen Laturkar',
    title: 'Assistant Manager (Mechanical)',
    doj: '14 December 2026',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908765',
    name: 'Narayana',
    title: 'Assistant Project Manager',
    doj: '30 November 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908766',
    name: 'Vikash Kumar',
    title: 'Assistant Manager (Quality)',
    doj: '14 December 2026',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908767',
    name: 'Appala Reddy Karri',
    title: 'Senior Manager (Electrical)',
    doj: '14 December 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908768',
    name: 'Durgesh Kumar',
    title: 'Deputy Manager Billing & Planning',
    doj: '25 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908769',
    name: 'Shamsuddin Mataldinni',
    title: 'Manager - Contracts (MEP)',
    doj: '23 November 2026',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908770',
    name: 'Md Aslam',
    title: 'Assistant Equipment Manager (Mechanical)',
    doj: '14 December 2026',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908771',
    name: 'Darshan P H',
    title: 'Assistant Facility Manager',
    doj: '28 December 2026',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908772',
    name: 'Siba Sankar Sahu',
    title: 'Senior Operations & Maintenance Manager',
    doj: '4 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908773',
    name: 'Vidya Anand',
    title: 'Manager - Construction',
    doj: '30 November 2026',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908774',
    name: 'Vinayak Javalkote',
    title: 'Assistant Manager Civil (Estimation and Execution)',
    doj: '21 December 2026',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908775',
    name: 'Firoz Jany',
    title: 'Assistant Manager (MEP)',
    doj: '28 December 2026',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908776',
    name: 'Anto Jenish',
    title: 'Senior Facility Manager',
    doj: '28 December 2026',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908777',
    name: 'Raja Purkait',
    title: 'Manager - Procurement',
    doj: '30 November 2026',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908778',
    name: 'Shareeph Khan',
    title: 'Operations & Maintenance Manager (Electrical)',
    doj: '25 January 2027',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase 2 (Orange Line)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908779',
    name: 'Saurabh Kumar',
    title: 'Senior Quantity Surveyor',
    doj: '30 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908780',
    name: 'Shree Vardhan Bissa',
    title: 'Project Manager',
    doj: '25 November 2026',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase 2 (Orange Line)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908781',
    name: 'Sayed Fayas',
    title: 'EHS Manager',
    doj: '11 January 2027',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Master Expansion & New Terminal',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908782',
    name: 'Sunil Kumar',
    title: 'Deputy Manager (Project)',
    doj: '21 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908783',
    name: 'Ashutosh Sahu',
    title: 'Assistant Manager - Electrical',
    doj: '25 November 2026',
    location: 'Bilaspur',
    project: 'Bhanupali–Bilaspur–Beri Broad-Gauge Rail Line',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908784',
    name: 'Magesh Rajandiran',
    title: 'Site Execution Manager (Civil)',
    doj: '29 January 2027',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908785',
    name: 'Abinesh Anbu Nj',
    title: 'Deputy Manager (EHS)',
    doj: '21 December 2026',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Master Expansion & New Terminal',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908786',
    name: 'Mukul Chauhan',
    title: 'Lead Electrical Engineer',
    doj: '29 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908787',
    name: 'Subrat Kumar Mahal',
    title: 'Deputy Manager - Project (Execution)',
    doj: '2 December 2026',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908788',
    name: 'Dhananjay Sharma',
    title: 'Manager - Civil Maintenance',
    doj: '11 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908789',
    name: 'Abdulgani',
    title: 'Assistant Manager (EHS)',
    doj: '14 December 2026',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Master Expansion & New Terminal',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908790',
    name: 'Arjun Singh',
    title: 'Quantity Surveyor Manager',
    doj: '7 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908791',
    name: 'Aman Kumar',
    title: 'Project Manager (Civil)',
    doj: '18 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908792',
    name: 'Avijeet Kamble',
    title: 'Manager - Civil',
    doj: '14 December 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908793',
    name: 'Sagar Kochale',
    title: 'Senior Project Manager',
    doj: '18 January 2027',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908794',
    name: 'Sumit Layek',
    title: 'Assistant Manager Quality',
    doj: '21 December 2026',
    location: 'Asansol',
    project: 'Varanasi–Kolkata Greenfield Expressway (Purulia–Asansol Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908795',
    name: 'Pramod Kumar',
    title: 'Senior Civil Engineer - Projects',
    doj: '14 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908796',
    name: 'Amalnath Kavuluru',
    title: 'Deputy EHS Manager',
    doj: '7 December 2026',
    location: 'Mumbai',
    project: 'Thane Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908797',
    name: 'Praveen kumar',
    title: 'Deputy Manager (Project)',
    doj: '21 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908798',
    name: 'Pawan Singh',
    title: 'Senior Project Manager (Mechanical)',
    doj: '4 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908799',
    name: 'Gurpreet Singh',
    title: 'Assistant Manager - Civil',
    doj: '21 December 2026',
    location: 'Chandigarh',
    project: 'Chandigarh-Bathinda Expressway',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908800',
    name: 'Pravin Pandey',
    title: 'Deputy Manager - Civil',
    doj: '21 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908801',
    name: 'Dipak Koli',
    title: 'Senior Manager - Facility',
    doj: '2 February 2027',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908802',
    name: 'Tahir Malik',
    title: 'Assistant Manager (Quality)',
    doj: '21 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908803',
    name: 'Malhari Baban Gayke',
    title: 'Assistant Project Manager',
    doj: '14 December 2026',
    location: 'Navi Mumbai',
    project: 'Navi Mumbai Metro Expansion (Lines 2, 3, & 4 Loop)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908804',
    name: 'Akash Sharma',
    title: 'Assistant Manager (MEP)',
    doj: '28 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908805',
    name: 'Shrikantappa L T',
    title: 'Electrical Site Incharge',
    doj: '21 December 2026',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908806',
    name: 'Kannan A',
    title: 'Senior Manager QA/QC Civil',
    doj: '15 February 2027',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Master Expansion & New Terminal',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908807',
    name: 'ShunmugaSundaram S',
    title: 'Senior MEP Manager',
    doj: '28 December 2026',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908808',
    name: 'Guthala Ravikumar',
    title: 'Senior Environment Manager',
    doj: '25 January 2027',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908809',
    name: 'Harishankar Lalji Kannaujiya',
    title: 'Senior Lead Engineer (HSE)',
    doj: '11 January 2027',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908810',
    name: 'Ajit Kumar Upadhyay',
    title: 'Assistant Manager (Quality)',
    doj: '21 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908811',
    name: 'Sonera Sagar',
    title: 'Assistant Project Manager',
    doj: '11 January 2027',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908812',
    name: 'Indraneel Paul',
    title: 'Senior Project Coordinator',
    doj: '2 February 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908813',
    name: 'Jitendra B Panpatil',
    title: 'Senior Manager (EHS)',
    doj: '18 January 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908814',
    name: 'Thippanna Thippanna',
    title: 'Assistant Mechanical Manager (MEP)',
    doj: '18 January 2027',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908815',
    name: 'Chirag Khambhu',
    title: 'Project Manager (Electrical)',
    doj: '14 December 2026',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908816',
    name: 'Pankaj Kumar Patel',
    title: 'Assistant Manager (Electrical)',
    doj: '18 January 2027',
    location: 'Patna',
    project: 'Patna Metro Phase 1 (Underground Network: Line 1 & Line 2)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908817',
    name: 'Sonu Siwach',
    title: 'Senior Project Manager',
    doj: '18 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908818',
    name: 'Sunil Singh',
    title: 'Manager',
    doj: '14 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908819',
    name: 'Mohit Shrivastava',
    title: 'Senior Project Manager',
    doj: '18 January 2027',
    location: 'Lucknow',
    project: 'Lucknow–Kanpur Expressway (NE-6 / NH-27 Integration & Spurs)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908820',
    name: 'Ashutosh Tukaram Katkar',
    title: 'Principal Engineer',
    doj: '28 December 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908821',
    name: 'Alok Kumar Gautam',
    title: 'Assistant Manager (Project)',
    doj: '21 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908822',
    name: 'Bhaskar',
    title: 'Deputy QA/QC Manager',
    doj: '21 December 2026',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908823',
    name: 'Kiran Kumar',
    title: 'Manager - EHS',
    doj: '22 February 2027',
    location: 'Vishakhapatnam',
    project: 'Visakhapatnam Metro Rail (Phase 1)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908824',
    name: 'Rajib Sarkar',
    title: 'Senior Electrical Manager',
    doj: '12 January 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908825',
    name: 'Anil Kumar',
    title: 'Senior Electrical Manager (Maintenance)',
    doj: '15 February 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908826',
    name: 'Devendra Kumar',
    title: 'Principal Engineer',
    doj: '25 January 2027',
    location: 'Indore',
    project: 'Indore Metro (The Yellow Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908827',
    name: 'Nitin Kumar Tiwari',
    title: 'Project Manager',
    doj: '21 December 2026',
    location: 'Delhi',
    project: 'Delhi–Meerut Regional Rapid Transit (Namo Bharat - Delhi Subterranean Section)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908828',
    name: 'Subhash Kumar',
    title: 'Deputy Project Manager (Execution)',
    doj: '28 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908829',
    name: 'Yogesh Mhatre',
    title: 'Maintenance Manager',
    doj: '21 December 2026',
    location: 'Navi Mumbai',
    project: 'Navi Mumbai Metro Expansion (Lines 2, 3, & 4 Loop)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908830',
    name: 'Bikram Jena',
    title: 'Senior Project Manager',
    doj: '4 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908831',
    name: 'Aishwarya Meena',
    title: 'Deputy Manager Environment',
    doj: '25 January 2027',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase 2 (Orange Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908832',
    name: 'Vinay Suresh Yerate',
    title: 'Senior Civil Site Engineer',
    doj: '21 December 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908833',
    name: 'Tej Pratap Gupta',
    title: 'Principal Engineer',
    doj: '15 February 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908834',
    name: 'Arun Yadav',
    title: 'Assistant Project Manager',
    doj: '4 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908835',
    name: 'Ravi Ranjan Kumar',
    title: 'Assistant Manager (EHS)',
    doj: '4 January 2027',
    location: 'Patna',
    project: 'Patna Metro Phase 1 (Underground Network: Line 1 & Line 2)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908836',
    name: 'Abdul Nizam',
    title: 'Lead MEP Engineer',
    doj: '21 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908837',
    name: 'Sandip Awasare',
    title: 'Assistant Manager (Electrical)',
    doj: '25 January 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908838',
    name: 'Deepak Verma',
    title: 'Deputy Manager (EHS)',
    doj: '22 February 2027',
    location: 'Varanasi',
    project: 'The Ganga River Elevated Corridor',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908839',
    name: 'Abhishek Dabhade',
    title: 'Principal Engineer',
    doj: '21 December 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908840',
    name: 'Jay Prakash Kumar',
    title: 'Deputy Manager (Civil)',
    doj: '11 January 2027',
    location: 'Patna',
    project: 'Patna Metro Phase 1 (Underground Network: Line 1 & Line 2)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908841',
    name: 'Muthuraj',
    title: 'Senior QA/QC Engineer',
    doj: '4 January 2027',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908842',
    name: 'Pradip Budhwant',
    title: 'Senior Site Executive',
    doj: '28 December 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908843',
    name: 'Saddam Hussan',
    title: 'Deputy Manager ( Project )',
    doj: '4 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908844',
    name: 'Nitin Raibole',
    title: 'Senior Project Manager (Water Supply)',
    doj: '18 January 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908845',
    name: 'Sandeep Gupta',
    title: 'Deputy Manager (Mechanical)',
    doj: '25 January 2027',
    location: 'Bhopal',
    project: 'Western Bhopal 4-Lane Bypass (NH-46 to SH-28 Ring Link)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908846',
    name: 'Vasanthraj G',
    title: 'Senior Project Manager',
    doj: '21 December 2026',
    location: 'Chennai',
    project: 'Chennai Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908847',
    name: 'Akash Hossain Majumder',
    title: 'Senior Civil Engineer',
    doj: '21 December 2026',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908848',
    name: 'Seshubabu Bellamkonda',
    title: 'Senior Facility Manager',
    doj: '21 December 2026',
    location: 'Vijayawada',
    project: 'Bengaluru–Vijayawada Greenfield Economic Corridor (NH-544G)',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908849',
    name: 'Junaid Abass',
    title: 'Deputy Manager - EHS',
    doj: '25 January 2027',
    location: 'Srinagar',
    project: 'Srinagar International Airport (Sheikh ul-Alam) Master Expansion',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908850',
    name: 'Vikash Pandey',
    title: 'Senior HSE Specialist',
    doj: '21 December 2026',
    location: 'Patna',
    project: 'Patna Metro Phase 1 (Underground Network: Line 1 & Line 2)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908851',
    name: 'K Sanjay',
    title: 'Deputy Construction Manager',
    doj: '22 February 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908852',
    name: 'Abudin Khan',
    title: 'Deputy Manager',
    doj: '18 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908853',
    name: 'Amit Kumar Das',
    title: 'Assistant Manager (Project)',
    doj: '11 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Airport Expansion (Phase II)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908854',
    name: 'Gourab Chowdhuri',
    title: 'Assistant Manager (Electrical)',
    doj: '11 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908855',
    name: 'Epaphra Dev Deta',
    title: 'Deputy Manager Civil Execution',
    doj: '11 January 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908856',
    name: 'Ravi Kumar',
    title: 'Principal Engineer',
    doj: '25 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908857',
    name: 'Binoy Thomas',
    title: 'Deputy Manager',
    doj: '22 February 2027',
    location: 'Chennai',
    project: 'Chennai Port–Maduravoyal Double-Decker Elevated Expressway',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908858',
    name: 'Shanmugam Thangavel',
    title: 'Manager (Mechanical)',
    doj: '22 February 2027',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908859',
    name: 'Jitendra Chauhan',
    title: 'Assistant Manager (Project)',
    doj: '21 December 2026',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908860',
    name: 'Siva Bala Prasad',
    title: 'Assistant Project Manager',
    doj: '28 December 2026',
    location: 'Vishakhapatnam',
    project: 'Visakhapatnam Metro Rail (Phase 1)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908861',
    name: 'Pravesh Mishra',
    title: 'Deputy Manager (Civil)',
    doj: '21 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908862',
    name: 'Ramkumar Sharma',
    title: 'Deputy Manager HSE',
    doj: '1 February 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908863',
    name: 'Shubham Kumar Gupta',
    title: 'Senior Civil Engineer',
    doj: '21 December 2026',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908864',
    name: 'Manmohit Singh Bhamrah',
    title: 'Senior Project Manager',
    doj: '21 December 2026',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908865',
    name: 'Aditya Deogade',
    title: 'Senior Planning Manager',
    doj: '11 January 2027',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Verification Ongoing'
  },
  {
    olNo: 'SNSOL0908866',
    name: 'Kamal Jain',
    title: 'Deputy Manager',
    doj: '22 December 2026',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908867',
    name: 'Mohit Tripathi',
    title: 'Deputy Manager (Quality)',
    doj: '1 February 2027',
    location: 'Bhopal',
    project: 'Bhopal Metro Phase 1 (Blue Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908868',
    name: 'Ashish Kumar',
    title: 'Senior Manager QA/QC',
    doj: '28 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908869',
    name: 'Hassan Afzal',
    title: 'Assistant Manager (Quality)',
    doj: '11 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908870',
    name: 'Aakash Pachauri',
    title: 'Manager Civil',
    doj: '21 December 2026',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908871',
    name: 'Amit Krishna Naik',
    title: 'Deputy Quality Manager',
    doj: '1 March 2027',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908872',
    name: 'Rama Krishna',
    title: 'Deputy Manager',
    doj: '8 February 2027',
    location: 'Vishakhapatnam',
    project: 'Visakhapatnam Metro Rail (Phase 1)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908873',
    name: 'Syed Mustaqeem',
    title: 'Assistant Project Manager',
    doj: '11 January 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908874',
    name: 'Santosh Kumar Rai',
    title: 'Deputy Manager',
    doj: '28 December 2026',
    location: 'Patna',
    project: 'Patna Metro Phase 1 (Underground Network: Line 1 & Line 2)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908875',
    name: 'Mohammad Sadique',
    title: 'Senior Civil Inspector',
    doj: '27 January 2027',
    location: 'Noida',
    project: 'Aqua Line Metro: Botanical Garden to Sector 142 Link',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908876',
    name: 'Ajay Kanna K',
    title: 'Deputy Project Manager',
    doj: '1 March 2027',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Master Expansion & New Terminal',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908877',
    name: 'Rajkishor Nanda',
    title: 'Principal Safety Engineer',
    doj: '28 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908878',
    name: 'Rayapudi Ajay Babu',
    title: 'Project Engineer',
    doj: '18 January 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908880',
    name: 'Ankit Kumar Chaubey',
    title: 'Project Manager (Civil)',
    doj: '1 February 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908881',
    name: 'Saddam Hussain',
    title: 'Assistant Project Manager',
    doj: '11 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908882',
    name: 'Shrikant Mishra',
    title: 'Assistant Manager (Civil)',
    doj: '28 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908883',
    name: 'Ravi Shankar Kumar',
    title: 'Assistant Project Manager (Civil)',
    doj: '11 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908884',
    name: 'Rajesh Roshan',
    title: 'Senior Quality Manager',
    doj: '18 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908885',
    name: 'Ridoon Raman Khargharia',
    title: 'Senior Project Manager',
    doj: '28 December 2026',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908886',
    name: 'Tamboli Shajahan',
    title: 'Project Deputy Manager',
    doj: '28 December 2026',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908887',
    name: 'Saroj Kumar Sharma',
    title: 'Deputy Manager Safety',
    doj: '1 February 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908888',
    name: 'Lakshman Kumar Godasi',
    title: 'Senior Planning Engineer',
    doj: '25 January 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908889',
    name: 'Duddukunta Mahesh Reddy',
    title: 'Environmental Manager',
    doj: '1 February 2027',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908890',
    name: 'Mohammad Aquib',
    title: 'Assistant Project Manager (Civil)',
    doj: '18 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908891',
    name: 'Vivek Sahu',
    title: 'EHS Manager',
    doj: '18 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908892',
    name: 'Javed Khan',
    title: 'Project Deputy Manager',
    doj: '29 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908893',
    name: 'Sahanaj SK',
    title: 'Deputy Project Manager (Civil)',
    doj: '8 March 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908894',
    name: 'Ravi Shankar Kumar',
    title: 'Deputy Manager',
    doj: '20 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908895',
    name: 'Shubham Tripathi',
    title: 'Deputy Project Manager',
    doj: '18 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908896',
    name: 'Akshit Sharma',
    title: 'Senior Project Coordinator',
    doj: '18 January 2027',
    location: 'Gurugram',
    project: 'Gurugram Metro Rail Extension (HUDA City Centre to Cyber City Ring)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908897',
    name: 'Amarnath Gupta',
    title: 'Assistant Manager (Quality)',
    doj: '8 February 2027',
    location: 'Bhopal',
    project: 'Bhopal Metro Phase 1 (Blue Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908898',
    name: 'Mohd Shaheem Akhtar Ansari',
    title: 'Assistant Project Manager (Civil)',
    doj: '18 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908899',
    name: 'Bhavin Ugale',
    title: 'Senior Project Coordinator',
    doj: '28 December 2026',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908900',
    name: 'Samrudh Patila',
    title: 'Deputy Manager - Civil & Project',
    doj: '25 January 2027',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908901',
    name: 'Vaibhav Rai',
    title: 'Senior Quantity Surveyor',
    doj: '28 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908902',
    name: 'Vikrant',
    title: 'Deputy Project Manager',
    doj: '18 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908903',
    name: 'Malay Kumar Roul',
    title: 'Deputy Manager - Projects',
    doj: '1 March 2027',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908904',
    name: 'Nilesh Kumar',
    title: 'Assistant Manager (Quality)',
    doj: '25 January 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908905',
    name: 'Kishen Kumar',
    title: 'Deputy Manager - Planning',
    doj: '1 March 2027',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908906',
    name: 'MD Faruk Ansari',
    title: 'Deputy Manager - EHS',
    doj: '25 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908907',
    name: 'Aman Tripathi',
    title: 'Deputy Project Manager',
    doj: '22 February 2027',
    location: 'Bhopal',
    project: 'Bhopal Metro Phase 1 (Blue Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908908',
    name: 'Sumer Singh',
    title: 'Senior Safety Engineer',
    doj: '8 March 2027',
    location: 'Bhopal',
    project: 'Bhopal Metro Phase 1 (Blue Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908909',
    name: 'Harish Sain',
    title: 'Senior Electrical Engineer',
    doj: '4 January 2027',
    location: 'Gurugram',
    project: 'Gurugram Metro Rail Extension (HUDA City Centre to Cyber City Ring)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908910',
    name: 'Nikhil Bharatbhai Kakadiya',
    title: 'Deputy Construction Manager',
    doj: '15 March 2027',
    location: 'Surat',
    project: 'Surat Metro Phase 1 (Underground Corridors & Remaining Spans)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908911',
    name: 'Shashvat Raj',
    title: 'Deputy Manager',
    doj: '2 February 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908912',
    name: 'Sunil Kumar Vishwakarma',
    title: 'Deputy Manager (EHS)',
    doj: '15 March 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908913',
    name: 'Anurag Singh',
    title: 'Deputy Project Manager',
    doj: '18 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908914',
    name: 'Suraj Surendran',
    title: 'Deputy Project Manager',
    doj: '1 February 2027',
    location: 'Kochi',
    project: 'Kochi Metro Phase 2 (Pink Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908915',
    name: 'Karnan S',
    title: 'Deputy Project Manager',
    doj: '15 March 2027',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Master Expansion & New Terminal',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908916',
    name: 'Ravindra Raoji Rathod',
    title: 'Senior Site Execution Engineer',
    doj: '4 January 2027',
    location: 'Nagpur',
    project: 'Nagpur-Vijayawada Expressway',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908917',
    name: 'Nishikant Kumar',
    title: 'Deputy Manager (Civil)',
    doj: '25 January 2027',
    location: 'Patna',
    project: 'Patna Metro Phase 1 (Underground Network: Line 1 & Line 2)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908918',
    name: 'Jaydeep Solanki',
    title: 'Assistant Project Manager (Electrical)',
    doj: '15 March 2027',
    location: 'Vadodara',
    project: 'Vadodara High-Speed Rail (Bullet Train) Station',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908919',
    name: 'Rajesh Kumar Satrusalya',
    title: 'Project Manager',
    doj: '1 March 2027',
    location: 'Bhubaneswar',
    project: 'Cuttack-Bhubaneswar Metro Rail',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908920',
    name: 'Amit Kumar Gond',
    title: 'Assistant QA/QC Manager',
    doj: '25 January 2027',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908921',
    name: 'Mohammad Akram Ansari',
    title: 'Planning Manager',
    doj: '28 December 2026',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908922',
    name: 'Mohd Danish Abbasi',
    title: 'Deputy Manager (Quality)',
    doj: '22 March 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908923',
    name: 'Bikash Sharma',
    title: 'Deputy Manager (Quality)',
    doj: '1 February 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908924',
    name: 'Nandankumar Ms',
    title: 'Deputy Project Manager (Civil)',
    doj: '15 January 2027',
    location: 'Bengaluru',
    project: 'Bengaluru Suburban Rail Project (BSRP - Corridors 2 & 4)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908925',
    name: 'Ramachandra Padhy',
    title: 'Senior Safety Manager',
    doj: '25 January 2027',
    location: 'Bhubaneswar',
    project: 'Bhubaneswar Capital Region Ring Road (Bypass)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908926',
    name: 'Jitendra Kumar',
    title: 'Deputy Project Manager',
    doj: '25 January 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908927',
    name: 'Umesh Kumar',
    title: 'Assistant Manager (Planning & Billing)',
    doj: '25 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908928',
    name: 'Sachin Awasthi',
    title: 'Assistant Manager (Project)',
    doj: '22 March 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908929',
    name: 'Ravi Singh',
    title: 'Deputy Project Manager (Civil)',
    doj: '15 February 2027',
    location: 'Lucknow',
    project: 'Lucknow Metro Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908930',
    name: 'Hamidullah Sharief',
    title: 'Project Manager (Civil)',
    doj: '22 February 2027',
    location: 'Hyderabad',
    project: 'Hyderabad Metro Phase 2 (Airport & Radial Corridors)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908931',
    name: 'Sanjeev Lohia',
    title: 'Lead Engineer (Electrical)',
    doj: '15 February 2027',
    location: 'Noida',
    project: 'Aqua Line Metro: Botanical Garden to Sector 142 Link',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908932',
    name: 'Rafiq Ahmad Pirzada',
    title: 'Assistant Project Manager (Civil)',
    doj: '18 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908933',
    name: 'Gurugubelli Jagadeesh',
    title: 'Deputy Manager (QA/QC)',
    doj: '22 March 2027',
    location: 'Vishakhapatnam',
    project: 'Visakhapatnam Metro Rail (Phase 1)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908934',
    name: 'Rupesh Rajaram Dhuri',
    title: 'Assistant Manager - Civil',
    doj: '18 February 2027',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908935',
    name: 'Fakrudheen',
    title: 'Deputy Manager (Quality)',
    doj: '11 January 2027',
    location: 'Coimbatore',
    project: 'Coimbatore International Airport Master Expansion & New Terminal',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908936',
    name: 'Abhinav Kumar',
    title: 'Deputy Manager - Structures',
    doj: '25 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908937',
    name: 'Rahul Kumar Chaurasiya',
    title: 'Senior Site Engineer',
    doj: '15 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908938',
    name: 'Shubham Pal',
    title: 'Senior Civil Engineer',
    doj: '20 January 2027',
    location: 'Jaipur',
    project: 'Jaipur Metro Phase 2 (Orange Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908939',
    name: 'Afroj Alam',
    title: 'Deputy Quality Manager',
    doj: '22 February 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908940',
    name: 'Rameshwar Singh',
    title: 'Senior Manager - Project',
    doj: '18 February 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908941',
    name: 'Aawej Faruk Bagwan',
    title: 'Deputy Project Manager',
    doj: '1 February 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908942',
    name: 'Amol Bakshi',
    title: 'Deputy Manager',
    doj: '18 January 2027',
    location: 'Mumbai',
    project: 'Thane–Borivali Twin Tunnel Project',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908943',
    name: 'Subhamoy Patra',
    title: 'Assistant Manager (EHS)',
    doj: '22 March 2027',
    location: 'Kolkata',
    project: 'Kolkata Metro Line 3 (Purple Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908944',
    name: 'Sanjay Raikwar',
    title: 'Deputy Manager Quality (Civil)',
    doj: '1 February 2027',
    location: 'Indore',
    project: 'Indore Metro (The Yellow Line)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908945',
    name: 'M Rajanandan Sathy',
    title: 'Deputy Manager - EHS',
    doj: '1 February 2027',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908946',
    name: 'Rajnish Kumar Pandey',
    title: 'Assistant Manager Quality',
    doj: '1 February 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908947',
    name: 'Patel CharminKumar Rakeshbhai',
    title: 'Construction Manager',
    doj: '20 January 2027',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908948',
    name: 'Shivanand Tiwari',
    title: 'Senior HSE Officer',
    doj: '15 February 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908949',
    name: 'Sandeep Kumar',
    title: 'Deputy Manager (EHS)',
    doj: '7 June 2027',
    location: 'Vishakhapatnam',
    project: 'Visakhapatnam Metro Rail (Phase 1)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908950',
    name: 'Tarun Kumar',
    title: 'Deputy Project Manager (Civil)',
    doj: '1 February 2027',
    location: 'Hyderabad',
    project: 'Rajiv Gandhi International Airport (RGIA - Shamshabad) Mega Expansion Phase 2',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908951',
    name: 'Prasad Deshmukh',
    title: 'Deputy Manager (Planning)',
    doj: '22 February 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908952',
    name: 'Soumen Das',
    title: 'Assistant Manager - Quality',
    doj: '1 February 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908953',
    name: 'Azim Ahmad Chaudhary',
    title: 'Deputy Manager - Maintenance',
    doj: '22 February 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908954',
    name: 'Divyesh Ramani',
    title: 'Quality Manager',
    doj: '25 January 2027',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908955',
    name: 'Ayaz Jilani',
    title: 'Senior Engineer (QA/QC)',
    doj: '25 January 2027',
    location: 'Delhi',
    project: 'Delhi Metro Phase 4 (Golden Line Extension)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908956',
    name: 'Akash Sharma',
    title: 'Deputy Manager (Quality)',
    doj: '8 February 2027',
    location: 'Gurugram',
    project: 'Gurugram Metro Rail Extension (HUDA City Centre to Cyber City Ring)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908957',
    name: 'Jitendra Mirchandani',
    title: 'Senior QA QC Manager',
    doj: '22 February 2027',
    location: 'Ahmedabad',
    project: 'Sabarmati Riverfront Phase 3 (Indira Bridge to GIFT City)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908958',
    name: 'Md Mahtab Hussain',
    title: 'Assistant Manager (Civil)',
    doj: '18 January 2027',
    location: 'Pune',
    project: 'Pune Metro Phase 2 (Line 4 & Line 4A Extensions)',
    status: 'Documents Pending'
  },
  {
    olNo: 'SNSOL0908959',
    name: 'Rishab Dewangan',
    title: 'Senior Maintenance Manager',
    doj: '25 March 2027',
    location: 'Raipur',
    project: 'Raipur-Dhanbad Economic Corridor (NH-43)',
    status: 'Documents Pending'
  },
];

const OfferVerification = () => {
  const searchParams = useSearchParams();
  const [searchInput, setSearchInput] = useState('');
  const [activeResult, setActiveResult] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    document.title = 'Authentication Check | SNS Construction';
    const q = searchParams.get('ol') || searchParams.get('q');
    if (q) {
      setSearchInput(q);
      handlePerformSearch(q);
    }
  }, [searchParams]);

  const handlePerformSearch = (queryStr) => {
    const cleanQuery = (queryStr || searchInput).trim().toUpperCase();
    if (!cleanQuery) return;

    setHasSearched(true);
    const match = offerVerificationData.find(
      (item) => item.olNo.toUpperCase() === cleanQuery || item.name.toUpperCase() === cleanQuery
    );
    setActiveResult(match || null);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    handlePerformSearch();
  };

  const getStatusBadgeClass = (status) => {
    if (status === 'Candidature Cancelled') return 'status-badge-cancelled';
    if (status === 'Verification Ongoing') return 'status-badge-ongoing';
    if (status === 'Documents Pending') return 'status-badge-pending';
    return 'status-badge-default';
  };

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Careers', path: '/careers' },
    { label: 'Authentication Check', path: null },
  ];

  return (
    <div className="ol-verify-page">
      {/* Hero Header */}
      <section className="ol-hero-section">
        <div className="ol-container">
          <div className="ol-breadcrumbs">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {crumb.path ? (
                  <Link href={crumb.path} className="crumb-link">{crumb.label}</Link>
                ) : (
                  <span className="crumb-current">{crumb.label}</span>
                )}
                {idx < breadcrumbs.length - 1 && <span className="crumb-separator">/</span>}
              </React.Fragment>
            ))}
          </div>

          <div className="ol-hero-content">
            <span className="ol-portal-badge">CORPORATE COMPLIANCE PORTAL</span>
            <h1 className="ol-hero-title">Authentication Check</h1>
            <p className="ol-hero-subtitle">
              Enter your official SNS Construction Offer Letter reference number below to verify candidature status and project allocation records.
            </p>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <section className="ol-main-section ol-container">
        <div className="ol-search-wrapper">
          {/* Search Input Card */}
          <div className="ol-search-card">
            <form onSubmit={handleSearchSubmit} className="ol-search-form">
              <label className="ol-input-label" htmlFor="ol-input">
                Offer Letter Reference Number (OL No.)
              </label>
              <div className="ol-search-box">
                <input
                  id="ol-input"
                  type="text"
                  className="ol-search-input"
                  placeholder="Enter OL No. (e.g. SNSOL0908518)"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  autoComplete="off"
                  required
                />
                <button type="submit" className="ol-submit-btn">
                  Check Status
                </button>
              </div>
            </form>
          </div>

          {/* Results Section - Only rendered after active search */}
          {hasSearched && (
            <div className="ol-results-area">
              {activeResult ? (
                <div className="ol-result-card">
                  {/* Header Banner */}
                  <div className="result-header">
                    <div className="result-header-left">
                      <span className="result-ol-number">{activeResult.olNo}</span>
                      <h2 className="result-candidate-name">{activeResult.name}</h2>
                    </div>
                    <div className="result-header-right">
                      <span className={`status-badge ${getStatusBadgeClass(activeResult.status)}`}>
                        {activeResult.status}
                      </span>
                    </div>
                  </div>

                  {/* Status Alert Banner */}
                  <div className={`status-notice-box notice-${getStatusBadgeClass(activeResult.status)}`}>
                    {activeResult.status === 'Candidature Cancelled' && (
                      <p>
                        <strong>Notice:</strong> This candidature has been marked as <u>Cancelled</u> by SNS Construction HR Compliance Management. The offer letter associated with this reference number is no longer active.
                      </p>
                    )}
                    {activeResult.status === 'Verification Ongoing' && (
                      <p>
                        <strong>Notice:</strong> Background check and credential verification for this candidate are currently <u>In Progress</u>. Final onboarding documentation will follow verification clearance.
                      </p>
                    )}
                    {activeResult.status === 'Documents Pending' && (
                      <p>
                        <strong>Notice:</strong> Required candidate verification documents are currently <u>Pending</u>. Please forward requested documentation to <a href="mailto:hrteam@snsconstructioninc.com">hrteam@snsconstructioninc.com</a>.
                      </p>
                    )}
                  </div>

                  {/* Details Grid */}
                  <div className="result-details-grid">
                    <div className="detail-item">
                      <span className="detail-label">Designation / Role</span>
                      <span className="detail-value highlight">{activeResult.title}</span>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">Assigned Project</span>
                      <span className="detail-value">{activeResult.project}</span>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">Project Location</span>
                      <span className="detail-value">{activeResult.location}</span>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">Expected Date of Joining</span>
                      <span className="detail-value">{activeResult.doj}</span>
                    </div>
                  </div>

                  {/* Footer Seal */}
                  <div className="result-card-footer">
                    <div className="footer-seal">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                        <path d="M9 12l2 2 4-4"/>
                      </svg>
                      <span>Official Record — SNS Construction HR Compliance System</span>
                    </div>
                    <a href="mailto:hrteam@snsconstructioninc.com?subject=Authentication Check Inquiry: " className="contact-hr-btn">
                      Contact HR Compliance
                    </a>
                  </div>
                </div>
              ) : (
                <div className="ol-not-found-card">
                  <div className="not-found-icon">⚠️</div>
                  <h3>No Record Found</h3>
                  <p>
                    No offer letter record matching <strong>"{searchInput}"</strong> was found in our authentication registry. Please verify the OL number format or contact corporate HR.
                  </p>
                  <div className="not-found-actions">
                    <button 
                      onClick={() => { setSearchInput(''); setHasSearched(false); }}
                      className="clear-search-btn"
                    >
                      Try Another Search
                    </button>
                    <a href="mailto:hrteam@snsconstructioninc.com" className="email-support-btn">
                      Email HR Support
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default OfferVerification;
