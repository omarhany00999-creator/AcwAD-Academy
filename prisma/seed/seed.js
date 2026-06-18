"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    const saltRounds = 12;
    const superAdminPassword = await bcrypt.hash('SuperAdmin@123', saltRounds);
    const superAdmin = await prisma.user.upsert({
        where: { email: 'superadmin@acwad.com' },
        update: {},
        create: {
            email: 'superadmin@acwad.com',
            passwordHash: superAdminPassword,
            fullName: 'Acwad Super Admin',
            role: client_1.UserRole.SUPER_ADMIN,
            isActive: true,
            isEmailVerified: true,
        },
    });
    const adminPassword = await bcrypt.hash('Admin@123', saltRounds);
    await prisma.user.upsert({
        where: { email: 'admin@acwad.com' },
        update: {},
        create: {
            email: 'admin@acwad.com',
            passwordHash: adminPassword,
            fullName: 'Acwad Admin',
            role: client_1.UserRole.ADMIN,
            isActive: true,
            isEmailVerified: true,
        },
    });
    const instructorPassword = await bcrypt.hash('Instructor@123', saltRounds);
    const instructor = await prisma.user.upsert({
        where: { email: 'instructor@acwad.com' },
        update: {},
        create: {
            email: 'instructor@acwad.com',
            passwordHash: instructorPassword,
            fullName: 'Jane Instructor',
            role: client_1.UserRole.INSTRUCTOR,
            isActive: true,
            isEmailVerified: true,
            bio: 'Senior software engineer and educator with 10 years of experience.',
        },
    });
    const studentPassword = await bcrypt.hash('Student@123', saltRounds);
    const student = await prisma.user.upsert({
        where: { email: 'student@acwad.com' },
        update: {},
        create: {
            email: 'student@acwad.com',
            passwordHash: studentPassword,
            fullName: 'John Student',
            role: client_1.UserRole.STUDENT,
            isActive: true,
            isEmailVerified: true,
        },
    });
    const viewOnlyPassword = await bcrypt.hash('ViewOnly@123', saltRounds);
    await prisma.user.upsert({
        where: { email: 'auditor@acwad.com' },
        update: {},
        create: {
            email: 'auditor@acwad.com',
            passwordHash: viewOnlyPassword,
            fullName: 'Auditor Account',
            role: client_1.UserRole.VIEW_ONLY,
            isActive: true,
            isEmailVerified: true,
        },
    });
    const webDevCategory = await prisma.category.upsert({
        where: { slug: 'web-development' },
        update: {},
        create: {
            name: 'Web Development',
            slug: 'web-development',
            description: 'Frontend, backend, and full-stack web development courses.',
        },
    });
    await prisma.category.upsert({
        where: { slug: 'data-science' },
        update: {},
        create: {
            name: 'Data Science',
            slug: 'data-science',
            description: 'Data analysis, machine learning, and AI courses.',
        },
    });
    const course = await prisma.course.upsert({
        where: { slug: 'complete-nestjs-bootcamp' },
        update: {},
        create: {
            instructorId: instructor.id,
            categoryId: webDevCategory.id,
            title: 'Complete NestJS Bootcamp',
            slug: 'complete-nestjs-bootcamp',
            description: 'Learn to build production-ready backend APIs with NestJS, Prisma, and PostgreSQL.',
            shortDescription: 'Master backend development with NestJS from scratch.',
            price: 49.99,
            currency: 'usd',
            level: client_1.CourseLevel.INTERMEDIATE,
            status: client_1.CourseStatus.PUBLISHED,
            publishedAt: new Date(),
        },
    });
    const moduleOne = await prisma.module.upsert({
        where: { id: '00000000-0000-0000-0000-000000000001' },
        update: {},
        create: {
            id: '00000000-0000-0000-0000-000000000001',
            courseId: course.id,
            title: 'Getting Started',
            position: 1,
        },
    });
    await prisma.lesson.upsert({
        where: { id: '00000000-0000-0000-0000-000000000010' },
        update: {},
        create: {
            id: '00000000-0000-0000-0000-000000000010',
            moduleId: moduleOne.id,
            title: 'Introduction to NestJS',
            description: 'Overview of NestJS architecture and core concepts.',
            durationS: 600,
            position: 1,
            isPreview: true,
        },
    });
    await prisma.enrollment.upsert({
        where: { studentId_courseId: { studentId: student.id, courseId: course.id } },
        update: {},
        create: {
            studentId: student.id,
            courseId: course.id,
        },
    });
    console.log('Seed completed successfully.');
    console.log({ superAdminId: superAdmin.id, instructorId: instructor.id, studentId: student.id });
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map