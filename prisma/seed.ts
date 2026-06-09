import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

const connectionString = process.env.DATABASE_URL!;
const adapter = new PrismaPg(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  const authors = await Promise.all([
    prisma.author.create({
      data: {
        name: 'Gabriel García Márquez',
        biography: 'Escritor colombiano, premio Nobel de Literatura 1982.',
      },
    }),
    prisma.author.create({
      data: {
        name: 'J.K. Rowling',
        biography: 'Escritora británica, creadora de la saga Harry Potter.',
      },
    }),
    prisma.author.create({
      data: {
        name: 'George Orwell',
        biography:
          'Escritor y periodista británico, autor de 1984 y Rebelión en la granja.',
      },
    }),
    prisma.author.create({
      data: {
        name: 'Jane Austen',
        biography:
          'Escritora británica, conocida por sus novelas de amor y crítica social.',
      },
    }),
    prisma.author.create({
      data: {
        name: 'Stephen King',
        biography:
          'Escritor estadounidense de terror, suspense y ciencia ficción.',
      },
    }),
    prisma.author.create({
      data: {
        name: 'Isabel Allende',
        biography:
          'Escritora chilena, una de las autoras más leídas del mundo en español.',
      },
    }),
    prisma.author.create({
      data: {
        name: 'Haruki Murakami',
        biography:
          'Escritor japonés, conocido por sus obras surrealistas y melancólicas.',
      },
    }),
    prisma.author.create({
      data: {
        name: 'Juan Rulfo',
        biography:
          'Escritor mexicano, autor de Pedro Páramo y El llano en llamas.',
      },
    }),
  ]);

  const publishers = await Promise.all([
    prisma.publisher.create({
      data: { name: 'Penguin Random House', address: 'Nueva York, EE.UU.' },
    }),
    prisma.publisher.create({
      data: {
        name: 'Editorial Sudamericana',
        address: 'Buenos Aires, Argentina',
      },
    }),
    prisma.publisher.create({
      data: { name: 'Bloomsbury Publishing', address: 'Londres, Reino Unido' },
    }),
    prisma.publisher.create({
      data: { name: 'Seix Barral', address: 'Barcelona, España' },
    }),
    prisma.publisher.create({
      data: { name: 'Alfaguara', address: 'Madrid, España' },
    }),
  ]);

  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Cómics' } }),
    prisma.category.create({ data: { name: 'Desarrollo Personal' } }),
    prisma.category.create({ data: { name: 'Drama' } }),
    prisma.category.create({ data: { name: 'Fantasía' } }),
    prisma.category.create({ data: { name: 'Historia' } }),
    prisma.category.create({ data: { name: 'Juvenil' } }),
    prisma.category.create({ data: { name: 'Manga' } }),
    prisma.category.create({ data: { name: 'Romance' } }),
    prisma.category.create({ data: { name: 'Tecnología' } }),
    prisma.category.create({ data: { name: 'Terror' } }),
  ]);

  const [drama, fantasia, historia, juvenil, , romance, , terror] = categories;

  await Promise.all([
    prisma.book.create({
      data: {
        title: 'Cien años de soledad',
        isbn: '9780307474728',
        description:
          'La novela más conocida de Gabriel García Márquez, narra la historia de la familia Buendía en el pueblo de Macondo.',
        price: 19.99,
        stock: 50,
        coverImage: 'https://images.cdn.com/cien-anos-de-soledad.jpg',
        pages: 496,
        language: 'Español',
        year: 1967,
        authorId: authors[0].id,
        publisherId: publishers[1].id,
        categories: { connect: [{ id: drama.id }, { id: fantasia.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'El amor en los tiempos del cólera',
        isbn: '9780307387264',
        description:
          'Una historia de amor que perdura a través de los años, ambientada en el Caribe colombiano.',
        price: 16.99,
        stock: 30,
        coverImage:
          'https://images.cdn.com/el-amor-en-los-tiempos-del-colera.jpg',
        pages: 368,
        language: 'Español',
        year: 1985,
        authorId: authors[0].id,
        publisherId: publishers[1].id,
        categories: { connect: [{ id: romance.id }, { id: drama.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Harry Potter y la piedra filosofal',
        isbn: '9780747532699',
        description:
          'El primer libro de la saga Harry Potter, donde un niño descubre que es un mago y comienza su aventura en Hogwarts.',
        price: 12.99,
        stock: 100,
        coverImage: 'https://images.cdn.com/harry-potter-1.jpg',
        pages: 309,
        language: 'Inglés',
        year: 1997,
        authorId: authors[1].id,
        publisherId: publishers[2].id,
        categories: { connect: [{ id: fantasia.id }, { id: juvenil.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Harry Potter y la cámara secreta',
        isbn: '9780747538493',
        description:
          'El segundo año de Harry en Hogwarts, donde descubre la misteriosa cámara secreta.',
        price: 12.99,
        stock: 85,
        coverImage: 'https://images.cdn.com/harry-potter-2.jpg',
        pages: 341,
        language: 'Inglés',
        year: 1998,
        authorId: authors[1].id,
        publisherId: publishers[2].id,
        categories: { connect: [{ id: fantasia.id }, { id: juvenil.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: '1984',
        isbn: '9780451524935',
        description:
          'Una distopía que retrata un futuro totalitario donde el Gran Hermano todo lo vigila.',
        price: 14.99,
        stock: 60,
        coverImage: 'https://images.cdn.com/1984.jpg',
        pages: 328,
        language: 'Inglés',
        year: 1949,
        authorId: authors[2].id,
        publisherId: publishers[0].id,
        categories: { connect: [{ id: drama.id }, { id: historia.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Rebelión en la granja',
        isbn: '9780451526342',
        description:
          'Una fábula satírica sobre una revolución animal que termina corrompiéndose.',
        price: 11.99,
        stock: 45,
        coverImage: 'https://images.cdn.com/rebelion-en-la-granja.jpg',
        pages: 112,
        language: 'Inglés',
        year: 1945,
        authorId: authors[2].id,
        publisherId: publishers[0].id,
        categories: { connect: [{ id: drama.id }, { id: historia.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Orgullo y prejuicio',
        isbn: '9780141439518',
        description:
          'La clásica novela de Jane Austen sobre Elizabeth Bennet y el señor Darcy, llena de ironía y crítica social.',
        price: 9.99,
        stock: 40,
        coverImage: 'https://images.cdn.com/orgullo-y-prejuicio.jpg',
        pages: 432,
        language: 'Inglés',
        year: 1813,
        authorId: authors[3].id,
        publisherId: publishers[0].id,
        categories: { connect: [{ id: romance.id }, { id: drama.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Sentido y sensibilidad',
        isbn: '9780141439662',
        description:
          'La historia de las hermanas Dashwood y sus experiencias en el amor y la sociedad.',
        price: 9.99,
        stock: 25,
        coverImage: 'https://images.cdn.com/sentido-y-sensibilidad.jpg',
        pages: 352,
        language: 'Inglés',
        year: 1811,
        authorId: authors[3].id,
        publisherId: publishers[0].id,
        categories: { connect: [{ id: romance.id }, { id: drama.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'It (Eso)',
        isbn: '9781501142970',
        description:
          'Un grupo de niños se enfrenta a una entidad maligna que adopta la forma de sus peores miedos.',
        price: 22.99,
        stock: 35,
        coverImage: 'https://images.cdn.com/it-eso.jpg',
        pages: 1138,
        language: 'Inglés',
        year: 1986,
        authorId: authors[4].id,
        publisherId: publishers[0].id,
        categories: { connect: [{ id: terror.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'El resplandor',
        isbn: '9780307743657',
        description:
          'Una familia se muda a un hotel aislado donde fuerzas sobrenaturales amenazan la cordura del padre.',
        price: 15.99,
        stock: 40,
        coverImage: 'https://images.cdn.com/el-resplandor.jpg',
        pages: 688,
        language: 'Inglés',
        year: 1977,
        authorId: authors[4].id,
        publisherId: publishers[0].id,
        categories: { connect: [{ id: terror.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'La casa de los espíritus',
        isbn: '9780061120084',
        description:
          'La épica historia de la familia Trueba a través de varias generaciones en un país latinoamericano.',
        price: 17.99,
        stock: 30,
        coverImage: 'https://images.cdn.com/la-casa-de-los-espiritus.jpg',
        pages: 560,
        language: 'Español',
        year: 1982,
        authorId: authors[5].id,
        publisherId: publishers[4].id,
        categories: { connect: [{ id: drama.id }, { id: fantasia.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Tokio Blues (Norwegian Wood)',
        isbn: '9780375704024',
        description:
          'Una nostálgica historia de amor y pérdida ambientada en el Tokio de los años 60.',
        price: 15.99,
        stock: 20,
        coverImage: 'https://images.cdn.com/tokio-blues.jpg',
        pages: 296,
        language: 'Japonés',
        year: 1987,
        authorId: authors[6].id,
        publisherId: publishers[3].id,
        categories: { connect: [{ id: romance.id }, { id: drama.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Kafka en la orilla',
        isbn: '9781400079278',
        description:
          'Una novela surrealista que entrelaza las historias de un joven que huye de su hogar y un anciano que habla con gatos.',
        price: 18.99,
        stock: 25,
        coverImage: 'https://images.cdn.com/kafka-en-la-orilla.jpg',
        pages: 467,
        language: 'Japonés',
        year: 2002,
        authorId: authors[6].id,
        publisherId: publishers[3].id,
        categories: { connect: [{ id: fantasia.id }, { id: drama.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Pedro Páramo',
        isbn: '9780802132905',
        description:
          'Una novela fundamental del realismo mágico mexicano que narra la historia de un pueblo fantasma.',
        price: 12.99,
        stock: 30,
        coverImage: 'https://images.cdn.com/pedro-paramo.jpg',
        pages: 144,
        language: 'Español',
        year: 1955,
        authorId: authors[7].id,
        publisherId: publishers[1].id,
        categories: { connect: [{ id: drama.id }, { id: fantasia.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'El llano en llamas',
        isbn: '9780802132912',
        description:
          'Colección de cuentos que retratan la vida rural en México con un estilo crudo y poético.',
        price: 11.99,
        stock: 20,
        coverImage: 'https://images.cdn.com/el-llano-en-llamas.jpg',
        pages: 176,
        language: 'Español',
        year: 1953,
        authorId: authors[7].id,
        publisherId: publishers[1].id,
        categories: { connect: [{ id: drama.id }, { id: historia.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Harry Potter y el prisionero de Azkaban',
        isbn: '9780747542155',
        description:
          'El tercer año de Harry en Hogwarts, donde un peligroso prisionero escapa de Azkaban.',
        price: 13.99,
        stock: 75,
        coverImage: 'https://images.cdn.com/harry-potter-3.jpg',
        pages: 435,
        language: 'Inglés',
        year: 1999,
        authorId: authors[1].id,
        publisherId: publishers[2].id,
        categories: { connect: [{ id: fantasia.id }, { id: juvenil.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Harry Potter y el cáliz de fuego',
        isbn: '9780747546245',
        description:
          'El cuarto año de Harry en Hogwarts, donde participa en el Torneo de los Tres Magos.',
        price: 14.99,
        stock: 70,
        coverImage: 'https://images.cdn.com/harry-potter-4.jpg',
        pages: 734,
        language: 'Inglés',
        year: 2000,
        authorId: authors[1].id,
        publisherId: publishers[2].id,
        categories: { connect: [{ id: fantasia.id }, { id: juvenil.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'Crónica de una muerte anunciada',
        isbn: '9781400034956',
        description:
          'Una novela corta que narra los eventos que llevan al asesinato de Santiago Nasar.',
        price: 10.99,
        stock: 35,
        coverImage:
          'https://images.cdn.com/cronica-de-una-muerte-anunciada.jpg',
        pages: 128,
        language: 'Español',
        year: 1981,
        authorId: authors[0].id,
        publisherId: publishers[1].id,
        categories: { connect: [{ id: drama.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'El otoño del patriarca',
        isbn: '9780307474735',
        description:
          'Una novela sobre la soledad del poder absoluto en un dictador latinoamericano.',
        price: 14.99,
        stock: 15,
        coverImage: 'https://images.cdn.com/el-otono-del-patriarca.jpg',
        pages: 304,
        language: 'Español',
        year: 1975,
        authorId: authors[0].id,
        publisherId: publishers[1].id,
        categories: { connect: [{ id: drama.id }, { id: historia.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'El psicoanalista',
        isbn: '9786073100612',
        description:
          'Un psicoanalista recibe un anónimo amenazante que le da 15 días para descubrir quién quiere destruirlo.',
        price: 16.99,
        stock: 40,
        coverImage: 'https://images.cdn.com/el-psicoanalista.jpg',
        pages: 496,
        language: 'Español',
        year: 2002,
        authorId: authors[0].id,
        publisherId: publishers[0].id,
        categories: { connect: [{ id: terror.id }] },
      },
    }),
    prisma.book.create({
      data: {
        title: 'El principito',
        isbn: '9780156012195',
        description:
          'Un piloto perdido en el desierto conoce a un pequeño príncipe que le enseña las lecciones más valiosas de la vida.',
        price: 8.99,
        stock: 90,
        coverImage: 'https://images.cdn.com/el-principito.jpg',
        pages: 96,
        language: 'Francés',
        year: 1943,
        authorId: authors[0].id,
        publisherId: publishers[0].id,
        categories: { connect: [{ id: fantasia.id }, { id: juvenil.id }] },
      },
    }),
  ]);

  const bookCount = await prisma.book.count();

  console.log('✅ Seeding completed successfully!');
  console.log(`   Authors: ${authors.length}`);
  console.log(`   Publishers: ${publishers.length}`);
  console.log(`   Categories: ${categories.length}`);
  console.log(`   Books: ${bookCount}`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
