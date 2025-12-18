import numpy as np
import matplotlib.pyplot as plt
import math
import copy
from Follow import Create_leader_trajectory
from Follow import SafeArea_discrete_all

# ---------- Données ----------

# paramètres du leader
v = np.array([1.2, 1.2])      
dt = 0.1
alpha = 0.1
D = 3.0                      
k = 2.0                      
k_leader = 2.0               

# paramètres du leader
leader_idx = 0
leader_speed = 0.2 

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

    # pondération du barycentre
    leader_weight = 10.0
    weights = np.ones(N)
    weights[leader_idx] = leader_weight
    center = np.average(X, axis=0, weights=weights)
    
    # position désirée du leader
    leader_desired = Create_leader_trajectory(t)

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

    # mise à jour positions
    X_new = X + U * dt + v
    return X_new