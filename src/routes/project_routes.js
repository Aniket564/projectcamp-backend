import { Router } from "express";

import {
  getProjects,
  getProjectById,
  createProject,
  addMembersToProject,
  updateProject,
  getProjectMembers,
  deleteMember,
  deleteProject,
  updateMemberRole,
} from "../controller/project.controllers.js";

import { validate } from "../middlewares/validator.middlewares.js";

import {
  createProjectValidator,
  addMemberToProjectValidator,
} from "../validators/index.js";

import {
  verifyJWT,
  validateProjectPermission,
} from "../middlewares/auth.middleware.js";

import {
  UserRolesEnum,
  AvailableUserRole,
} from "../utils/constant.js";


const router = Router();


// Authentication middleware
router.use(verifyJWT);



router
  .route("/")
  .get(getProjects)
  .post(
    createProjectValidator(),
    validate,
    createProject
  );


router
  .route("/:projectId")
  .get(
    validateProjectPermission(AvailableUserRole),
    getProjectById
  )
  .put(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    validate,
    updateProject
  )
  .delete(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    deleteProject
  );


router
  .route("/:projectId/members")
  .get(
    getProjectMembers
  )
  .post(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    addMemberToProjectValidator(),
    validate,
    addMembersToProject
  );


router
  .route("/:projectId/members/:userId")
  .put(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    updateMemberRole
  )
  .delete(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    deleteMember
  );


export default router;