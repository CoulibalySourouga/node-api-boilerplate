import { Request, Response } from 'express';
import prisma from '../config/prisma';
import {
  hashPassword,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
} from './auth.utils';

import jwt from 'jsonwebtoken';
import { ENV } from '../config/env';
import { JwtPayload } from './auth.types';

// Simulation d'une base de données en mémoire (on remplacera par Prisma)
//const users: { id: string; name: string; email: string; password: string }[] = [];

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ message: 'Tous les champs sont requis' });
      return;
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });
    if (existingUser) {
      res.status(400).json({ message: 'Email déjà utilisé' });
      return;
    }

    const hashedPassword = await hashPassword(password);
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // users.push(newUser);

    const accessToken = generateAccessToken({ userId: newUser.id, email });
    const refreshToken = generateRefreshToken({ userId: newUser.id, email });

    await prisma.user.update({
      where: { id: newUser.id },
      data: { refreshToken },
    });

    res.status(201).json({
      message: 'Compte créé avec succès',
      user: { id: newUser.id, name: newUser.name, email: newUser.email },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: 'Email et mot de passe requis' });
      return;
    }

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });
    if (!user) {
      res.status(401).json({ message: 'Email ou mot de passe incorrect' });
      return;
    }

    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      res.status(401).json({ message: 'Email ou mot de passe incorrect' });
      return;
    }

    const accessToken = generateAccessToken({ userId: user.id, email });
    const refreshToken = generateRefreshToken({ userId: user.id, email });

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    res.status(200).json({
      message: 'Connexion réussie',
      user: { id: user.id, name: user.name, email },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.body;

    await prisma.user.update({
      where: { id: userId },
      data: { refreshToken: null },
    });

    res.status(200).json({ message: 'Déconnexion réussie' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const refresh = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(401).json({ message: 'Refresh token manquant' });
      return;
    }

    // Vérifier le refresh token
    const decoded = jwt.verify(
      refreshToken,
      ENV.JWT_REFRESH_SECRET
    ) as JwtPayload;

    // Vérifier que le token existe en base
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user || user.refreshToken !== refreshToken) {
      res.status(401).json({ message: 'Refresh token invalide' });
      return;
    }

    // Générer un nouveau access token
    const newAccessToken = generateAccessToken({
      userId: user.id,
      email: user.email,
    });

    res.status(200).json({
      accessToken: newAccessToken,
    });
  } catch (error) {
    res.status(401).json({ message: 'Refresh token expiré ou invalide' });
  }
};
