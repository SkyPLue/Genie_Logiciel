import numpy as np
import matplotlib.pyplot as plt
import math
import copy
from cvxopt import matrix, solvers

# Silence cvxopt progress
solvers.options['show_progress'] = False

# ---------- paramètres ----------
v = np.array([0.0, 0.0])     # drift global (tu peux remettre [1.2,1.2] si tu veux)
dt = 0.1
alpha = 0.1
D = 3.0                      # distance minimale
k = 2.0                      # gain consensus pour followers
k_leader = 2.0               # gain suivi trajectoire pour le leader (augmenté pour mieux suivre)

# leader params
leader_idx = 0
leader_speed = 0.2       # utilisé dans la trajectoire

# ---------- utilitaires ----------
def circle(n_points, radius, center):
    return np.array([
        [center[0] + radius * math.cos(2 * math.pi * i / n_points),
         center[1] + radius * math.sin(2 * math.pi * i / n_points)]
        for i in range(n_points)
    ])

def plot_trajectories(hist, title="Consensus + Leader + CBF"):
    for i in range(len(hist[0])):
        X = [step[i,0] for step in hist]
        Y = [step[i,1] for step in hist]
        plt.plot(X, Y, label=f"Agent {i}" + (" (leader)" if i==leader_idx else ""))
    plt.title(title)
    plt.xlabel("X")
    plt.ylabel("Y")
    plt.grid(True)
    plt.gca().set_aspect('equal')
    plt.legend()
    plt.show()

def leader_trajectory(t):
    # Trajectoire sinusoidale pour une visualisation claire du suivi
    x = leader_speed * t
    y = 8.0 * math.sin(0.05 * t)  # amplitude 8, fréquence basse pour oscillations visibles
    return np.array([x, y])

# ---------- QP-based CBF correction ----------
def SafeArea_discrete_all(Xi, u_ref, X_others, D, dt):
    """
    Xi : position agent i (2,)
    u_ref : commande de référence (2,)
    X_others : array (m,2) des autres agents
    Renvoie : commande corrigée u (2,)
    """
    # QP: minimize (u - u_ref)^T (u - u_ref)  => Q = 2I, c = -2 u_ref
    Q = matrix(2.0 * np.eye(2))
    c = matrix(-2.0 * u_ref)

    # Construire contraintes A u <= b à partir des CBFs :
    # grad_h = 2 (Xi - Xj), contrainte: grad_h^T u >= -alpha * h / dt
    # => -grad_h^T u <= alpha * h / dt
    A_list = []
    b_list = []

    for Xj in X_others:
        diff = Xi - Xj
        dist2 = np.dot(diff, diff)
        h = dist2 - D**2
        grad_h = 2.0 * diff
        if np.linalg.norm(grad_h) < 1e-8:
            continue
        A_list.append(-grad_h.reshape(1,2))
        b_list.append(alpha * h / dt)

    if not A_list:
        return u_ref

    A = matrix(np.vstack(A_list))
    b = matrix(np.array(b_list, dtype=float).reshape(-1,1))

    try:
        sol = solvers.qp(Q, c, A, b)
        if sol['status'] != 'optimal':
            return u_ref
        u_opt = np.array(sol['x']).flatten()
        return u_opt
    except Exception as e:
        return u_ref

# ---------- dynamique de consensus avec leader ----------
def step_consensus_with_leader(X, t):
    """
    X : (N,2) positions
    t : temps courant (s)
    Renvoie X_new
    """
    X = np.asarray(X, dtype=float)
    N = len(X)
    U = np.zeros_like(X)

    # pondération du barycentre : le leader compte plus (augmenté pour un suivi plus serré)
    leader_weight = 10.0
    weights = np.ones(N)
    weights[leader_idx] = leader_weight
    center = np.average(X, axis=0, weights=weights)
    
    # position désirée du leader
    leader_desired = leader_trajectory(t)

    for i in range(N):
        Xi = X[i]
        X_others = np.delete(X, i, axis=0)
        if i == leader_idx:
            # leader : suit la trajectoire (loi proportionnelle)
            u_ref = k_leader * (leader_desired - Xi)
        else:
            # follower : mouvement vers le barycentre
            u_ref = k * (center - Xi)
        U[i] = SafeArea_discrete_all(Xi, u_ref, X_others, D, dt)

    # mise à jour positions (vectorisée)
    X_new = X + U * dt + v
    return X_new

# ---------------- main ----------------
if __name__ == "__main__":
    # initialisation : agents sur un cercle
    N_agents = 4
    data = circle(N_agents, 15.0, (0.0, 0.0))
    # Position initiale du leader alignée avec sa trajectoire
    data[leader_idx] = leader_trajectory(0.0)
    print("Moyenne initiale :", np.mean(data, axis=0))

    T = 1000
    hist = [data.copy()]
    t = 0.0

    for step in range(T):
        data = step_consensus_with_leader(data, t)
        hist.append(data.copy())
        t += dt

    # Affichage des trajectoires finales
    plot_trajectories(hist, title="Swarm guided by leader (sinusoidal trajectory) with CBF")

    # Animation avec tracé des trajectoires
    plt.figure(figsize=(10, 8))
    plt.ion()  # Mode interactif
    
    # Stocker les historiques de positions pour tracer les trajectoires
    leader_traj_x = []
    leader_traj_y = []
    follower_traj_x = [[] for _ in range(N_agents - 1)]
    follower_traj_y = [[] for _ in range(N_agents - 1)]
    
    for step in range(0, len(hist), 5):  # Toutes les 5 étapes pour accélérer
        plt.clf()
        X = hist[step]
        
        # Mettre à jour les historiques
        leader_traj_x.append(X[leader_idx, 0])
        leader_traj_y.append(X[leader_idx, 1])
        
        for j in range(N_agents):
            if j == leader_idx:
                continue
            idx = j if j < leader_idx else j - 1
            follower_traj_x[idx].append(X[j, 0])
            follower_traj_y[idx].append(X[j, 1])
        
        # Tracer les trajectoires
        # Leader
        plt.plot(leader_traj_x, leader_traj_y, color='red', linewidth=2, label='Leader trajectory')
        # Followers
        colors = ['blue', 'green', 'orange']
        for i in range(N_agents - 1):
            plt.plot(follower_traj_x[i], follower_traj_y[i], color=colors[i], linewidth=1, alpha=0.7)
        
        # Tracer les positions actuelles
        # Leader
        plt.scatter(X[leader_idx, 0], X[leader_idx, 1], color='red', s=100, zorder=5, label='Leader')
        # Followers
        for j in range(N_agents):
            if j == leader_idx:
                continue
            color = colors[j-1] if j > leader_idx else colors[j]
            plt.scatter(X[j, 0], X[j, 1], color=color, s=50, zorder=5)
        
        plt.title(f"Leader tracking with CBF")
        plt.xlabel("X")
        plt.ylabel("Y")
        plt.grid(True)
        plt.gca().set_aspect('equal')
        plt.xlim(-20, 60)
        plt.ylim(-20, 20)
        plt.legend()
        plt.pause(0.01)
    
    plt.ioff()
    plt.show()