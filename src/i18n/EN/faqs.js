/* eslint-disable */
const faqs = [
  {
    title: 'Do I receive a certificate upon completing my studies?',
    text: [
      'Our philosophy is very practical, literally: we believe that the value is in what you are able to do, not what a paper says. Therefore, we place a lot of importance on having a professional project portfolio by the end of the bootcamp that meets the demands of companies in the sector. Likewise, we always issue a certificate that verifies you have successfully met the bootcamp objectives and are prepared to enter the job market as a Full-Stack web developer. You can add this certificate to your profile on platforms like LinkedIn, InfoJobs, etc.'
    ],
    includedIn: [
      'general'
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'About bootcamps'
  },
  {
    title:
      'What is the difference between bootcamps, powercamps, and summercamps?',
    text: [
      'The bootcamp is an intensive course that helps you train as a web development professional with the clear goal of securing employment.',
      'Powercamps are short courses to acquire new skills that are highly in demand today, like the Growth Marketing powercamp, or to specialize in more complex subjects within a specific profile, like the React Native powercamp.',
      'Summercamps are short programming courses for young people where they can learn programming basics from scratch and create their own video game.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      'summer-codecamp'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'How are powercamps different from the courses found in the market?',
    text: [
      'Unlike conventional courses, powercamps are based on the Bootcamp methodology. This innovative American educational method allows students to learn in an accelerated and intensive manner, entirely practically, using agile methodologies. Powercamps, like bootcamps, have a curriculum designed by reverse engineering, that is, created from the skills needed to work in the real world and is constantly updated to the market.',
      'All our instructors have extensive international experience in the content we teach at Reboot Academy. They share a passion for helping each student achieve their goals, both inside and outside the classroom. Just with our internal team alone, the added value of the course is enormous. Additionally, for each type of course, we have guest speakers who give masterclasses, which generates even more complete content, with examples of real cases and very useful for each subject. Moreover, at Reboot Academy we not only provide class schedules with teachers connected live, but also schedules for personalized tutorials so that students can get the most out of the course.'
    ],
    includedIn: [
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'In what language are the classes taught?',
    text: [
      'Communication with the teaching staff of all bootcamps is in Spanish. However, as the programming languages are in English, the materials used throughout the programme are in English.'
    ],
    includedIn: [
      'general',
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      'summer-codecamp'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'What materials do I need for the courses?',
    text: [
      'You need to have your own computer. After the courses, we want all the tools and projects you have created to be with you forever. You can work with Mac, Windows, and Linux operating systems, as long as they have at least 6 GB of memory.'
    ],
    includedIn: [
      'full-stack',
      'full-stack-employed'
      // 'digital-product-design'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'What is the admission process like?',
    text: [
      'To apply for any of our programmes, you must first submit an application form. After reviewing it, you will be invited to a technical interview and, if you advance, to a personal interview. If you are selected and accept the place, you will receive the pre-work (about 60 hours of content) for you to practice before the bootcamp. This way, you will be well prepared for the start.'
    ],
    includedIn: [
      'general',
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      'summer-codecamp'
    ],
    category: 'Admissions'
  },
  {
    title:
      'How long does the admission process take, and when will I know the response?',
    text: [
      'The application process can last a week or more. After the interview, most candidates receive a response within the next 5 business days.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Admissions'
  },
  {
    title: 'Are prior knowledge required to be admitted?',
    text: [
      'While a degree in computer science or experience in programming is really useful, it is not necessary for our programs. Applicants without previous experience have often spent considerable time learning on their own, realized they love it, and are ready to take their learning to the next level with mentoring and guidance.',
      'Whether you have programming experience or not, prepare to work very hard during our bootcamps, you will grow personally and professionally.'
    ],
    includedIn: [
      'full-stack',
      'full-stack-desempleados',
      'full-stack-employed',
      'wise',
      'e-commerce'
    ],
    category: 'Admissions'
  },
  {
    title:
      'What prior knowledge do I need to enrol in the Artificial Intelligence course?',
    text: [
      'Our programme is designed to be accessible even to those with no previous AI experience. However, a basic understanding of mathematics and programming is recommended to get the most out of the course content.'
    ],
    includedIn: ['ia'],
    category: 'Admissions'
  },
  {
    title: 'What certification will I get at the end of the course?',
    text: [
      'Upon successful completion of the course, you will receive a certificate certifying your competencies in the bootcamp, endorsed by Reboot Academy.'
    ],
    includedIn: ['ia', 'full-stack-desempleados', 'e-commerce'],
    category: 'Admissions'
  },
  {
    title: 'What kind of support will I receive during the course?',
    text: [
      'You will have the support of experienced instructors, access to online resources and the opportunity to participate in study groups to facilitate your learning.'
    ],
    includedIn: ['ia', 'full-stack-desempleados', 'e-commerce'],
    category: 'Admissions'
  },

  {
    title:
      'What job opportunities will I have when I finish the Artificial Intelligence bootcamp?',
    text: [
      'At the end of the bootcamp, you will be prepared for roles such as Software Developer, Data Scientist, Data Analyst, among others. In addition, you will have access to our job board and post-bootcamp follow-up to help you get your first job in the technology sector.'
    ],
    includedIn: ['ia'],
    category: 'Admissions'
  },
  {
    title:
      'What job opportunities will I have at the end of the eCommerce course?',
    text: [
      'Upon completion of the bootcamp, you will be prepared for roles such as eCommerce Web Developer and Full-Stack Developer for online shops. You will learn how to create and optimise digital sales platforms, integrating payment solutions, product management and user experience to maximise conversions.'
    ],
    includedIn: ['e-commerce'],
    category: 'Admissions'
  },
  {
    title: 'What job opportunities will I have at the end of the course?',
    text: [
      'After completing the bootcamp, you will be prepared for roles such as Full-Stack Web Developer, Frontend Developer or Backend Developer. You will learn the most in-demand technologies in the sector, which will allow you to work in both startups and large companies.'
    ],
    includedIn: ['full-stack-desempleados'],
    category: 'Admissions'
  },
  {
    title: 'What sets this course apart from other programmes available?',
    text: [
      "Our hands-on approach, combined with experienced trainers and a strong network of employers, provides you with comprehensive training geared to today's job market."
    ],
    includedIn: ['ia', 'full-stack-desempleados', 'e-commerce'],
    category: 'Admissions'
  },
  {
    title: 'Do I need a laptop? What material do I have to bring to class?',
    text: [
      'Yes. You need to bring your own laptop to class. After all, you will be a developer, so we want all the tools and projects you have created to accompany you after the bootcamp. We support machines based on Mac, Windows, and Linux, but we recommend at least 6 GB of memory. You will need headphones to access video content within our learning platform. We provide everything you will need: comfortable chairs, individual work areas and external monitors.'
    ],
    includedIn: ['full-stack', 'full-stack-employed'],
    category: 'Admissions'
  },
  {
    title: 'Do I need a laptop? What material do I have to bring to class?',
    text: [
      'No, we provide everything you will need: laptop, comfortable chairs, individual work areas and external monitors.'
    ],
    includedIn: ['full-stack', 'full-stack-desempleados', 'e-commerce', 'ia'],
    category: 'Admissions'
  },
  {
    title: 'Do you accept students who are not from the Canary Islands?',
    text: [
      'Private courses are open to people from any background. However, to access subsidized courses, it is essential that candidates reside in the Canary Islands.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-desempleados',
      // 'full-stack-employed',
      // 'ia',
      // 'e-commerce'
      // 'digital-product-design'
    ],
    category: 'Admissions'
  },
  {
    title: 'Are different programming languages taught?',
    text: [
      'As a programming language, JavaScript is taught, although other types of language such as HTML and CSS are also covered. And of course, within each one, their different variants are taught. For example, Node JS, Express JS, Sequelize, React, among others.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'If a student falls behind, are they expelled?',
    text: [
      'We do everything possible to support each student who is falling behind with additional help and tutorials so that they are up to date. We want everyone to achieve success and will work very hard to support them through the program.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'How many students are there per class?',
    text: [
      "We opt for classes with small groups of between 6 and 12 people, as it is very important to dedicate individualized and exclusive time to each of the students. This is especially true in the project week, where the coaching and technical guidance work by the teachers to get each one's work off the ground is key, as they will be part of their final portfolio."
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'How many projects and exercises will I work on during the course?',
    text: [
      'This will vary depending on the program. But as we have a project-based curriculum, we guarantee that you will start programming from the first day! Throughout the programming bootcamp, you will develop more than 15 technical practices and 4 real projects.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-desempleados',
      // 'full-stack-employed',
      // 'ia',
      // 'e-commerce'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'When is graduation?',
    text: [
      'On the last day of the bootcamp, we will hold a graduation ceremony for the students. This event is meant to celebrate the achievements, perseverance, and professional growth. After months of programming, it is a breath of fresh air and the ideal moment to leap into the job market, which is a new challenge in itself. The graduation day will take place during the last week of the bootcamp.',
      'Students will have the opportunity to showcase the projects they have built from scratch during the course in front of their classmates, friends, family, and special guests like reputable companies looking for talent.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'Is there a final exam?',
    text: [
      'No. What you will do is a final project that you will develop throughout the bootcamp.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'summer-codecamp',
      'wise'
    ],
    category: 'About bootcamps'
  },
  {
    title: 'Do you offer financing options?',
    text: [
      'At Reboot Academy, we are committed to offering as much help as possible so that all candidates can become students of our courses. We have partnered with top-level financial institutions to offer qualified applicants loans with very low interest rates.'
    ],
    includedIn: [
      // 'general'
      // 'full-stack',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financing and scholarships'
  },
  {
    title: 'Do you offer scholarships?',
    text: [
      "Yes. Reboot Academy believes that everyone should have access to the highest level of education on the planet. That's why we offer general financial support scholarships, and sometimes, many companies decide to invest in Reboot Academy training and we offer special scholarships. Find out about the scholarships currently available and get yours!"
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financing and scholarships'
  },
  {
    title: 'Can I apply for more than one scholarship?',
    text: [
      'Yes, you can apply for more than one scholarship, but these will not be cumulative. Due to limited funding in our scholarship fund, students are limited to one scholarship per person.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financing and scholarships'
  },
  {
    title: 'When is the deadline for submitting scholarships?',
    text: [
      'Due to high demand and limited funding, we encourage students to apply for their scholarships as soon as possible.'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financing and scholarships'
  },
  {
    title: 'If I am granted a scholarship, how will I receive it?',
    text: [
      'Our accounting department will directly deduct your scholarship from the total tuition payment.'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financing and scholarships'
  },
  {
    title: 'When should I pay the tuition?',
    text: [
      'Amounts and payment dates will vary depending on the program. Keep in mind that for all bootcamps, the first payment of the deposit is what unlocks the prework before starting the course.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design'
    ],
    category: 'Financing and scholarships'
  },
  {
    title: 'How will I create my professional network?',
    text: [
      "Your goals are ours too. That's why we have built a network of collaborating companies both locally and internationally, as well as technical recruiters, who will ensure you receive a wide variety of job opportunities at the end of the course."
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design'
    ],
    category: 'About the curriculum'
  },
  {
    title: '13 or 20 weeks is very little time, how much will I really learn?',
    text: [
      'We can say that, at first, most of our students doubt what they can achieve by the end of the program. However, as the bootcamp progresses, our students quickly gain confidence as they find themselves solving real problems, creating advanced web applications, and thinking like true software developers.',
      'If you dedicate the time, work hard, and are absolutely hungry to learn and develop yourself personally and professionally, we guarantee you will find success within the bootcamp you choose.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design'
    ],
    category: 'About the curriculum'
  },
  {
    title: 'What type of projects do students develop?',
    text: [
      "We encourage students to present project ideas because they generally work harder on things they are passionate about. If you don't have an idea, don't worry. We will help you decide one.",
      'Each project is reviewed to ensure that it is neither too easy nor too difficult and that it adequately reflects what you will learn. Each project will be built in about a week, from the design/layout stage and scaling the database to connecting the back-end for full functionality.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'About the curriculum'
  },
  {
    title: 'Do you offer support after finishing the bootcamp?',
    text: [
      'Our team will ensure that you have a resume worthy of being seen, we will develop your own personal brand and work it with your profiles on social networks. This also involves identifying which positions and companies align with the job you dream of. Do you want to join a local company or be part of a large team? Do you want to work remotely and be a digital nomad? Ready to go to Asia? We are with you!',
      'After finishing the bootcamp, you will receive practical advice on how to leverage your own social network and build strong, lasting relationships that will accompany you throughout your life. Whether in person or remotely, to prepare for an interview or to boost a business, our students have access to our professional support services.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design'
    ],
    category: 'About the curriculum'
  },
  {
    title: 'How long will it take after the bootcamp to get a job?',
    text: [
      'This depends on each individual. However, generally, it is estimated that it can take two to three months to find a job in the sector after the bootcamp. This time is considered necessary to generate or improve the CV, to start contacting the professional network created during the bootcamp to arrange interviews, continue practicing to improve what was learned, etc.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design'
    ],
    category: 'General'
  },
  {
    title: 'Do you offer part-time bootcamps?',
    text: [
      'Yes! We offer part-time bootcamps as an alternative to full-time, because we understand that many people have to balance their studies with other responsibilities. These are: Full-Stack Web Developer, Data Scientist, Marketing Growth Hacking, UX/UI Design.'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design'
    ],
    category: 'General'
  },
  {
    title: 'What are the masterclasses about?',
    text: [
      'We have aligned an impressive group of speakers, technology leaders in leading companies, who will come to campus to teach you what it means to really work in technology. #NoFilters #NoNonsense You will learn how developers work both in multinational corporations and in distributed startups, what a typical day is like for their engineers, or what these companies look for in developers entering the market.'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design'
    ],
    category: 'General'
  },
  {
    title: 'Is there a code of conduct for students and staff?',
    text: [
      'Yes. There are rules that must be followed for good coexistence among students, staff, and the rest of the people in the building.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'General'
  },
  {
    title: 'Why choose Reboot Academy?',
    text: [
      'Be part of the technological revolution, you will learn what really matters without the need for prior knowledge.',
      'All our instructors have extensive international experience in the contents we teach at Reboot Academy. They share the passion for helping students achieve their goals, both inside and outside the classroom. Additionally, for each type of course, we have expert speakers who give masterclasses, which generates even more complete content, with examples of real cases and very useful for each subject. Moreover, at Reboot Academy we not only provide class schedules with teachers connected live, but also schedules for personalized tutorials so that each student can get the most out of the course.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'About Reboot Academy'
  },
  {
    title: 'What is Reboot Academy?',
    text: [
      'Reboot Academy offers a unique programming bootcamp in the world that integrates Technology, Design, and Business in a holistic way. It is the first bootcamp in the Canary Islands with global reach. Through an intensive and multidisciplinary program, it aims to train talented people and turn them into the most sought-after programmers of the future.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'About Reboot Academy'
  },
  {
    title: 'Why was Reboot Academy created?',
    text: [
      "After more than 20 years leading technology teams in multinational companies and startups in Europe and Asia, the director of Reboot Academy, Fer Martín, has seen how there is a market that increasingly demands technological positions, with prestigious professions with above-average salaries. That's why Reboot Academy was created, to train those who will be the most sought-after developers and developers of the future, capable of working remotely for international companies."
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'About Reboot Academy'
  },
  {
    title: 'Are prior knowledge necessary?',
    text: [
      'It is assumed that students have basic knowledge of SEO and SEM, as well as basic experience with tools like Google Analytics, Google Ads, Facebook Ads, Search Console, and some other specific ones (Semrush, Ahrefs, Sistrix, Screaming frog, etc.).',
      'In addition, previous experience in developing Digital Marketing campaigns is required.'
    ],
    includedIn: ['digital-product-design'],
    category: 'Bootcamp Digital Product Design'
  },
  {
    title: 'Do I need to have anything installed on the computer?',
    text: [
      'Chrome browser and another Chromium-based browser will be used for the installation of extensions.',
      'Work will be done on cloud-based tools without the need for third-party software installed on the computer.'
    ],
    includedIn: ['digital-product-design'],
    category: 'Bootcamp Digital Product Design'
  },
  {
    title: 'Will it be a practical or theoretical course?',
    text: [
      'The powercamp will have a hybrid model. The goal is that they learn, and for this, the best way is to practice and apply the concepts, starting initially from a theoretical part that allows understanding the fundamental bases.'
    ],
    includedIn: ['digital-product-design'],
    category: 'Bootcamp Digital Product Design'
  },
  {
    title: 'Will there be a final project?',
    text: [
      'The student can work on their own project if they wish, but the course will focus on working on different practical cases and scenarios to have a more global vision.'
    ],
    includedIn: ['digital-product-design'],
    category: 'Bootcamp Digital Product Design'
  },
  {
    title: 'What is the Digital Kit?',
    text: [
      'Digital Kit is an initiative of the Government of Spain managed by Red.es that aims to promote the digitization of small companies, micro-enterprises, and self-employed individuals, with aid for the adoption of digital solutions that increase their competitiveness and contribute to modernizing the Spanish production fabric. The program has a budget of 3.067 billion euros, financed by the European Union through the NextGenerationEU funds, within the framework of the Recovery, Transformation, and Resilience Plan, the Spain Digital 2025 agenda, and the Digitalization Plan of SMEs 2021 - 2025, and aims to digitize SMEs and self-employed individuals from all productive sectors throughout the national territory over the next three years.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: 'Who can be beneficiaries of the Digital Kit?',
    text: [
      'The Digital Kit aid is directed to small companies, micro-enterprises, and self-employed individuals from any sector who want or need to join the digital change to improve and streamline the daily tasks of their company.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: 'Can I hire several digitization solutions?',
    text: [
      'Yes, once the Digital Kit aid is granted, the beneficiary company has 6 months to spend it on up to 5 services of 1-year duration. The idea of the program is to finance various digital solutions, provided they do not exceed the maximum amount of the aid.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: 'Does the Digital Kit voucher expire?',
    text: [
      'Yes, each voucher has an expiration date. If you are a company beneficiary of the Digital Kit, you have 6 months to redeem it from the moment it is granted.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title:
      'Is it possible to choose more than one technological solution per category?',
    text: [
      'No, but you can select various digital solutions from different categories. Also, a Digital Agent can be part of different categories of solutions depending on the services they offer. However, you can apply for the digital voucher for several digitization solutions from different categories, for example: renewing the website, setting up an online store, implementing a CRM, and hiring cloud backups (4 different categories) always keeping in mind that the maximum amount of the digital voucher is 12,000 €.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: 'Can I upgrade a solution or service I already have?',
    text: [
      'You can redeem your digital voucher to acquire a new digital service you did not previously have or to improve a digital service already implemented, provided it represents a "functional improvement," linked to "the replaced solution not meeting one of the minimum requirements required," as indicated by the call.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title:
      'If I have more than one company, can I request a voucher for each one?',
    text: [
      'If you are self-employed, you can only submit a single voucher. But, if you have several companies, you can request a voucher for each one of them.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: 'Is it possible to be a beneficiary and a digital agent?',
    text: [
      'This is one of the frequently asked questions about the Digital Kit that we hear most often. No, it is not possible to be both a beneficiary company and a digital agent.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: '¿Who is this course for?',
    text: ['This edition is exlusively for unemployed women.'],
    includedIn: ['wise'],
    category: 'About bootcamps'
  }
]

export default faqs
