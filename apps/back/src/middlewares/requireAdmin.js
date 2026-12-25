export function requireAdmin(req, res, next) {
    const token = req.header('x-admin-token')?.trim();
    const expected = process.env.ADMIN_TOKEN?.trim();

    if (!expected || !token || token !== expected) {
        return res.status(401).json({ ok: false, error: 'No autorizado' });
    }

    return next();
}