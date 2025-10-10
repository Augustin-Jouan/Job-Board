
// cree une company sur la data base


import bcrypt from "bcrypt";

import { PrismaClient } from '/home/augustin-jouan/Documents/T-WEB-501-REN_4/myapp/generated/prisma/index.js';

const prisma = new PrismaClient();

// async function main() {
//   const company = await prisma.company.create({
//     data: {
//       name: 'AugustusBishossetus SARL',
//       industry: 'histoire',
//       contactEmail: 'gus@grecquoromaine.fr',
//       headOffice: 'trou2, Balle',
//     },
//   });

//   console.log('✅ Company added:', company);
// }

// main()
//   .catch((e) => console.error(e))
//   .finally(async () => await prisma.$disconnect());


  

// cree une company sur la data base



async function main() {
  const hashedPassword = await bcrypt.hash('password123', 12);
  const user = await prisma.user.create({
    data: {
      email: 'admin@admin.com',
      password: hashedPassword,
      profile: 'admin',
      
    },
  });
  console.log('✅ user added:', user);
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());