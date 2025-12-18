import numpy as np
import matplotlib.pyplot as plt
import math
import copy
from cvxopt import matrix, solvers

solvers.options['show_progress'] = False

# ---------- QP-based CBF correction ----------

def SafeArea_discrete_all(Xi, u_ref, X_others, D, dt):
    """
    Xi : position agent i (2,)
    u_ref : direction de référence (2,)
    X_others : array (m,2) des autres agents
    Renvoie : direction corrigée u (2,)
    """

    Q = matrix(2.0 * np.eye(2))
    c = matrix(-2.0 * u_ref)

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