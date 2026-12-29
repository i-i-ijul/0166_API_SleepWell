const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'SleepWell API',
      version: '1.0.0',
      description: 'Dokumentasi REST API SleepWell. Endpoint terproteksi menggunakan JWT Access Token.'
    },
    servers: [
      {
        url: process.env.API_BASE_URL || 'https://0166-sleep-well-pws.vercel.app',
        description: 'Production - Vercel'
      },
      {
        url: 'http://localhost:3000',
        description: 'Local development'
      }
    ],
    tags: [
      { name: 'Health', description: 'Status server dan database' },
      { name: 'Authentication', description: 'Registrasi, login, refresh token, dan profil pengguna' },
      { name: 'Sleep', description: 'Pencatatan dan pengelolaan tidur pengguna' },
      { name: 'Reports', description: 'Laporan tidur mingguan pengguna' },
      { name: 'Products', description: 'Katalog produk reward' },
      { name: 'Redemptions', description: 'Penukaran poin dan pengelolaan transaksi' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Masukkan Access Token saja. Swagger akan menambahkan prefix Bearer.'
        }
      },
      schemas: {
        Error: {
          type: 'object',
          properties: { message: { type: 'string', example: 'Terjadi kesalahan' } }
        },
        RegisterRequest: {
          type: 'object',
          required: ['nama', 'email', 'password'],
          properties: {
            nama: { type: 'string', maxLength: 100, example: 'Ijul' },
            email: { type: 'string', format: 'email', example: 'user@gmail.com' },
            password: { type: 'string', minLength: 8, example: 'password123' }
          }
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'user@gmail.com' },
            password: { type: 'string', example: 'password123' }
          }
        },
        RefreshRequest: {
          type: 'object',
          required: ['refreshToken'],
          properties: { refreshToken: { type: 'string', example: 'refresh-token-dari-login' } }
        },
        User: {
          type: 'object',
          properties: {
            id_user: { type: 'integer', example: 1 },
            nama: { type: 'string', example: 'Ijul' },
            email: { type: 'string', example: 'user@gmail.com' },
            total_poin: { type: 'integer', example: 40 },
            role: { type: 'string', enum: ['user', 'admin'], example: 'user' }
          }
        },
        SleepRequest: {
          type: 'object',
          required: ['sleep_date', 'bedtime', 'wake_time'],
          properties: {
            sleep_date: { type: 'string', format: 'date', example: '2026-12-28' },
            bedtime: { type: 'string', format: 'date-time', example: '2026-12-28T22:00:00.000Z' },
            wake_time: { type: 'string', format: 'date-time', example: '2026-12-29T06:00:00.000Z' }
          }
        },
        SleepUpdateRequest: {
          type: 'object',
          description: 'Semua properti opsional; minimal satu properti sebaiknya dikirim.',
          properties: {
            sleep_date: { type: 'string', format: 'date', example: '2026-12-28' },
            bedtime: { type: 'string', format: 'date-time', example: '2026-12-28T22:00:00.000Z' },
            wake_time: { type: 'string', format: 'date-time', example: '2026-12-29T06:00:00.000Z' }
          }
        },
        ProductRequest: {
          type: 'object',
          required: ['product_name', 'description', 'category', 'points_required', 'stock'],
          properties: {
            product_name: { type: 'string', maxLength: 100, example: 'Botol Minum' },
            description: { type: 'string', example: 'Botol minum SleepWell' },
            category: { type: 'string', maxLength: 100, example: 'Merchandise' },
            points_required: { type: 'integer', minimum: 1, example: 100 },
            stock: { type: 'integer', minimum: 0, example: 10 }
          }
        },
        ProductUpdateRequest: {
          type: 'object',
          properties: {
            product_name: { type: 'string', example: 'Botol Minum' },
            description: { type: 'string', example: 'Botol minum SleepWell' },
            category: { type: 'string', example: 'Merchandise' },
            points_required: { type: 'integer', minimum: 1, example: 100 },
            stock: { type: 'integer', minimum: 0, example: 10 }
          }
        },
        RedemptionRequest: {
          type: 'object',
          required: ['id_product'],
          properties: { id_product: { type: 'integer', minimum: 1, example: 1 } }
        },
        RedemptionStatusRequest: {
          type: 'object',
          required: ['status'],
          properties: { status: { type: 'string', enum: ['Menunggu Diambil', 'Selesai'], example: 'Selesai' } }
        }
      }
    },
    paths: {
      '/health': {
        get: {
          tags: ['Health'],
          summary: 'Memeriksa status server dan database',
          responses: {
            200: { description: 'Server dan database aktif' },
            503: { description: 'Koneksi database bermasalah' }
          }
        }
      },
      '/api/v1/auth/register': {
        post: {
          tags: ['Authentication'],
          summary: 'Registrasi pengguna baru',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } } },
          responses: { 201: { description: 'Registrasi berhasil' }, 400: { description: 'Validasi gagal atau email sudah terdaftar' } }
        }
      },
      '/api/v1/auth/login': {
        post: {
          tags: ['Authentication'],
          summary: 'Login dan memperoleh Access Token serta Refresh Token',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } } },
          responses: { 200: { description: 'Login berhasil; response berisi token, refreshToken, dan user' }, 401: { description: 'Email atau password salah' } }
        }
      },
      '/api/v1/auth/refresh': {
        post: {
          tags: ['Authentication'],
          summary: 'Memperbarui Access Token dan melakukan Refresh Token Rotation',
          description: 'Refresh Token lama akan dicabut dan diganti dengan Refresh Token baru.',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RefreshRequest' } } } },
          responses: { 200: { description: 'Token berhasil diperbarui' }, 401: { description: 'Refresh Token tidak valid, sudah digunakan, atau kedaluwarsa' } }
        }
      },
      '/api/v1/auth/me': {
        get: {
          tags: ['Authentication'],
          summary: 'Mengambil profil pengguna yang sedang login',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Profil pengguna berhasil diambil' }, 401: { description: 'Token tidak valid atau tidak tersedia' }, 404: { description: 'Pengguna tidak ditemukan' } }
        }
      },
      '/api/v1/sleep': {
        get: {
          tags: ['Sleep'], summary: 'Mengambil seluruh catatan tidur milik pengguna',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Daftar catatan tidur berhasil diambil' }, 401: { description: 'Tidak terautentikasi' } }
        },
        post: {
          tags: ['Sleep'], summary: 'Membuat catatan tidur',
          description: 'Durasi dan kategori dihitung oleh server. Kategori Ideal (420–540 menit) memperoleh 20 poin. Satu catatan per pengguna per tanggal.',
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/SleepRequest' } } } },
          responses: { 201: { description: 'Catatan tidur berhasil ditambahkan' }, 400: { description: 'Data tidak valid atau tanggal sudah memiliki catatan' }, 401: { description: 'Tidak terautentikasi' } }
        }
      },
      '/api/v1/sleep/{id_tidur}': {
        parameters: [{ name: 'id_tidur', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID catatan tidur' }],
        get: {
          tags: ['Sleep'], summary: 'Mengambil detail satu catatan tidur',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Detail catatan tidur' }, 404: { description: 'Catatan tidur tidak ditemukan' } }
        },
        put: {
          tags: ['Sleep'], summary: 'Memperbarui catatan tidur',
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/SleepUpdateRequest' } } } },
          responses: { 200: { description: 'Catatan tidur berhasil diperbarui' }, 400: { description: 'Data tidak valid atau tanggal duplikat' } }
        },
        delete: {
          tags: ['Sleep'], summary: 'Menghapus catatan tidur',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Catatan tidur berhasil dihapus; poin terkait dikurangi' }, 400: { description: 'Catatan tidur tidak ditemukan atau gagal dihapus' } }
        }
      },
      '/api/v1/reports/weekly': {
        get: {
          tags: ['Reports'], summary: 'Mengambil laporan tidur dalam rentang tanggal',
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: 'startDate', in: 'query', required: true, schema: { type: 'string', format: 'date', example: '2026-12-22' } },
            { name: 'endDate', in: 'query', required: true, schema: { type: 'string', format: 'date', example: '2026-12-28' } }
          ],
          responses: { 200: { description: 'Laporan tidur berhasil diambil' }, 400: { description: 'Rentang atau format tanggal tidak valid' } }
        }
      },
      '/api/v1/products': {
        get: {
          tags: ['Products'], summary: 'Mengambil seluruh produk reward',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Daftar produk berhasil diambil' }, 401: { description: 'Tidak terautentikasi' } }
        },
        post: {
          tags: ['Products'], summary: 'Menambahkan produk reward (Admin)',
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductRequest' } } } },
          responses: { 201: { description: 'Produk berhasil ditambahkan' }, 400: { description: 'Data produk tidak valid' }, 403: { description: 'Hanya admin yang diizinkan' } }
        }
      },
      '/api/v1/products/{id_product}': {
        parameters: [{ name: 'id_product', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID produk' }],
        get: {
          tags: ['Products'], summary: 'Mengambil detail produk',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Detail produk' }, 404: { description: 'Produk tidak ditemukan' } }
        },
        put: {
          tags: ['Products'], summary: 'Memperbarui produk (Admin)',
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductUpdateRequest' } } } },
          responses: { 200: { description: 'Produk berhasil diperbarui' }, 400: { description: 'Data produk tidak valid' }, 403: { description: 'Hanya admin yang diizinkan' }, 404: { description: 'Produk tidak ditemukan' } }
        },
        delete: {
          tags: ['Products'], summary: 'Menghapus produk (Admin)',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Produk berhasil dihapus' }, 403: { description: 'Hanya admin yang diizinkan' }, 404: { description: 'Produk tidak ditemukan' } }
        }
      },
      '/api/v1/redemptions': {
        post: {
          tags: ['Redemptions'], summary: 'Menukarkan poin dengan produk (User)',
          description: 'Poin pengguna dan stok produk akan berkurang jika transaksi berhasil.',
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RedemptionRequest' } } } },
          responses: { 201: { description: 'Penukaran berhasil' }, 400: { description: 'Stok habis, poin tidak cukup, atau produk tidak valid' }, 403: { description: 'Hanya user yang diizinkan' } }
        },
        get: {
          tags: ['Redemptions'], summary: 'Mengambil seluruh transaksi penukaran (Admin)',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Daftar seluruh transaksi' }, 403: { description: 'Hanya admin yang diizinkan' } }
        }
      },
      '/api/v1/redemptions/history': {
        get: {
          tags: ['Redemptions'], summary: 'Mengambil riwayat penukaran milik user',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Riwayat penukaran berhasil diambil' }, 403: { description: 'Hanya user yang diizinkan' } }
        }
      },
      '/api/v1/redemptions/{id_transaksi}/status': {
        put: {
          tags: ['Redemptions'], summary: 'Memperbarui status transaksi (Admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id_transaksi', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID transaksi penukaran' }],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RedemptionStatusRequest' } } } },
          responses: { 200: { description: 'Status transaksi berhasil diperbarui' }, 400: { description: 'Transisi status tidak diperbolehkan' }, 403: { description: 'Hanya admin yang diizinkan' }, 404: { description: 'Transaksi tidak ditemukan' } }
        }
      }
    }
  },
  apis: []
};

module.exports = swaggerJsdoc(options);
