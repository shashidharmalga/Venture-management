import { PrismaClient } from '../generated/prisma';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create default admin user
  const existingAdmin = await prisma.user.findUnique({ where: { username: 'admin' } });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('admin123', 12);
    await prisma.user.create({
      data: {
        username: 'admin',
        email: 'admin@plotrecords.local',
        passwordHash,
        role: 'ADMIN',
      },
    });
    console.log('✅ Admin user created:');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    console.log('   ⚠️  CHANGE THIS PASSWORD IN PRODUCTION!');
  } else {
    console.log('ℹ️  Admin user already exists, skipping.');
  }

  // Create a staff user as well
  const existingStaff = await prisma.user.findUnique({ where: { username: 'staff' } });
  if (!existingStaff) {
    const passwordHash = await bcrypt.hash('staff123', 12);
    await prisma.user.create({
      data: {
        username: 'staff',
        email: 'staff@plotrecords.local',
        passwordHash,
        role: 'STAFF',
      },
    });
    console.log('✅ Staff user created:');
    console.log('   Username: staff');
    console.log('   Password: staff123');
  }

  // Optional: Seed a few sample plots for development
  const sampleCount = await prisma.plot.count();
  if (sampleCount === 0) {
    console.log('🏗️  Adding sample plots for development...');

    await prisma.plot.create({
      data: {
        serialNumber: 'NM-RP-584-',
        plotNumber: '584',
        plotArea: '200 Sq.Yds',
        surveyNumber: 'Sy No. 123',
        venture: 'Shamshabad Airport Paradise Colony Phase-II',
        plotStatus: 'Encroached',
        lrsStatus: 'Pending',
        fencingStatus: 'Not Fenced',
        remarks: 'Plot No: 584 is encroached by Chennaiah Goud. Membership PAID in FULL. Survey amount PAID as mentioned below:',
        owner: {
          create: {
            ownerName: 'Rudra Sreenivas',
            ownerMobile: '9866228671',
            residentOf: 'Hyderabad',
            representedBy: '',
            representativeMobile: '',
            relationWithOwner: 'Self',
          },
        },
        saleInfo: {
          create: {
            saleDeedNumber: 'DOC-2024-584',
            saleDeedDate: new Date('2024-01-15'),
            registrationOffice: 'Sub-Registrar Office, Shamshabad',
            saleCount: 1,
          },
        },
        payments: {
          create: [
            {
              paymentType: 'MEMBERSHIP',
              payerName: 'Rudra Sreenivas',
              referenceNumber: 'UTR: 521874449011',
              amount: 5000,
              bank: 'Union Bank of India UPI',
              receiptDate: new Date('2025-08-06'),
            },
            {
              paymentType: 'SURVEY',
              payerName: 'Rudra Sreenivas',
              referenceNumber: 'UTR: 627411056968',
              amount: 7500,
              bank: 'Survey amount cb:--Sudhir MV – IDFC – UPI',
              receiptDate: new Date('2025-10-01'),
            },
          ],
        },
      },
    });

    await prisma.plot.create({
      data: {
        serialNumber: 'NM-SP-100-',
        plotNumber: '100',
        plotArea: '150 Sq.Yds',
        surveyNumber: 'Sy No. 45',
        venture: 'Shamshabad Airport Paradise Colony Phase-I',
        plotStatus: 'Clear',
        lrsStatus: 'Approved',
        fencingStatus: 'Fenced',
        owner: {
          create: {
            ownerName: 'Priya Sharma',
            ownerMobile: '9876543210',
            residentOf: 'Secunderabad',
            relationWithOwner: 'Self',
          },
        },
        saleInfo: {
          create: {
            saleDeedNumber: 'DOC-2023-100',
            saleDeedDate: new Date('2023-06-20'),
            registrationOffice: 'Sub-Registrar Office, Shamshabad',
            saleCount: 1,
          },
        },
        payments: {
          create: [
            {
              paymentType: 'MEMBERSHIP',
              payerName: 'Priya Sharma',
              referenceNumber: 'UTR: 112233445566',
              amount: 5000,
              bank: 'SBI UPI',
              receiptDate: new Date('2023-06-20'),
            },
          ],
        },
      },
    });

    await prisma.plot.create({
      data: {
        serialNumber: 'OM-RP-250-',
        plotNumber: '250',
        plotArea: '100 Sq.Yds',
        surveyNumber: 'Sy No. 78',
        venture: 'Shamshabad Airport Paradise Colony Phase-II',
        plotStatus: 'Disputed',
        lrsStatus: 'Pending',
        fencingStatus: 'Not Fenced',
        owner: {
          create: {
            ownerName: 'Ravi Kumar',
            ownerMobile: '9123456780',
            residentOf: 'Ranga Reddy',
            representedBy: 'Suresh Kumar',
            representativeMobile: '9988776655',
            relationWithOwner: 'Son',
          },
        },
        saleInfo: {
          create: {
            saleDeedNumber: 'DOC-2022-250',
            saleDeedDate: new Date('2022-03-10'),
            registrationOffice: 'Sub-Registrar Office, Shamshabad',
            saleCount: 2,
          },
        },
      },
    });

    console.log('✅ 3 sample plots created for development.');
  } else {
    console.log(`ℹ️  ${sampleCount} plots already exist, skipping sample data.`);
  }

  console.log('✅ Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
