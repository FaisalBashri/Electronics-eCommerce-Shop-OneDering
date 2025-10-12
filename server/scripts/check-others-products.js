const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function checkOthersProducts() {
  const othersCategory = await prisma.category.findFirst({ where: { name: "others" } });
  if (!othersCategory) {
    console.log("Kategori 'others' tidak ditemukan");
    return;
  }
  const products = await prisma.product.findMany({ where: { categoryId: othersCategory.id } });
  console.log("Produk di kategori 'others':", products);
}

checkOthersProducts().finally(() => prisma.$disconnect());
