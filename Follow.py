import numpy as np
import matplotlib.pyplot as plt
import math
import copy
from cvxopt import matrix, solvers
from CBF import SafeArea_discrete_all
from Consensus import step_consensus_with_leader

solvers.options['show_progress'] = False

# ---------- Données ----------

# paramètres du leader
default_velocity = np.array([1.2, 1.2])      
dt = 0.1
alpha = 0.1
D = 3.0                      
k = 2.0                      
k_leader = 2.0               

# paramètres du leader
leader_idx = 0
leader_speed = 0.2      

# ---------- Utilitaires ----------

def Create_Circle_Formation(n_points, radius, center):
    return np.array([
        [center[0] + radius * math.cos(2 * math.pi * i / n_points),
         center[1] + radius * math.sin(2 * math.pi * i / n_points)]
        for i in range(n_points)
    ])

def display_final_trajectories(hist, title="Consensus + Leader + CBF"):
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

# Créé une trajectoire pour le leader
def Create_leader_trajectory(t):
    x = leader_speed * t
    y = 8.0 * math.sin(0.05 * t)  
    return np.array([x, y])

# ---------------- main ----------------
if __name__ == "__main__":
    # initialisation : agents sur un cercle
    N_agents = 4
    data = Create_Circle_Formation(N_agents, 15.0, (0.0, 0.0))
    # Position initiale du leader alignée adefault_velocityec sa trajectoire
    data[leader_idx] = Create_leader_trajectory(0.0)
    print("Moyenne initiale :", np.mean(data, axis=0))

    T = 1000
    hist = [data.copy()]
    t = 0.0

    for step in range(T):
        data = step_consensus_with_leader(data, t)
        hist.append(data.copy())
        t += dt

    # Affichage des trajectoires finales
    display_final_trajectories(hist, title="Swarm guided by leader (sinusoidal trajectory) with CBF")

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