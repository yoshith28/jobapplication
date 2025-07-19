/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19  Distrib 10.5.29-MariaDB, for debian-linux-gnu (x86_64)
--
-- Host: localhost    Database: appdb
-- ------------------------------------------------------
-- Server version	5.6.51

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `appdb`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `appdb` /*!40100 DEFAULT CHARACTER SET latin1 */;

USE `appdb`;

--
-- Table structure for table `application`
--

DROP TABLE IF EXISTS `application`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `application` (
  `application_id` int(11) NOT NULL,
  `application_date` date DEFAULT NULL,
  `location_preference` varchar(255) DEFAULT NULL,
  `skills` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `years_of_experience` int(11) NOT NULL,
  `job_id` int(11) NOT NULL,
  `user_user_id` bigint(20) DEFAULT NULL,
  `jobid` int(11) DEFAULT NULL,
  `userid` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`application_id`),
  KEY `FKls6sryk64ga8o5t4bym8qu3vm` (`job_id`),
  KEY `FK8kcfa12qn4soj6ygtveduvvb2` (`user_user_id`),
  KEY `FK61f0ef4d99u1newn8cwx30j98` (`jobid`),
  KEY `FK3ga1nw5lk8in7w6tn5d00s9vm` (`userid`),
  CONSTRAINT `FK3ga1nw5lk8in7w6tn5d00s9vm` FOREIGN KEY (`userid`) REFERENCES `user` (`user_id`),
  CONSTRAINT `FK61f0ef4d99u1newn8cwx30j98` FOREIGN KEY (`jobid`) REFERENCES `job` (`job_id`),
  CONSTRAINT `FK8kcfa12qn4soj6ygtveduvvb2` FOREIGN KEY (`user_user_id`) REFERENCES `user` (`user_id`),
  CONSTRAINT `FKls6sryk64ga8o5t4bym8qu3vm` FOREIGN KEY (`job_id`) REFERENCES `job` (`job_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `application`
--

LOCK TABLES `application` WRITE;
/*!40000 ALTER TABLE `application` DISABLE KEYS */;
INSERT INTO `application` VALUES (5,'2000-06-06','opijjh','sredfgh','dxfg',2,1,NULL,NULL,NULL),(6,'2000-06-06','sxdcf','udskh','dxfg',3,2,NULL,NULL,NULL);
/*!40000 ALTER TABLE `application` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `application_seq`
--

DROP TABLE IF EXISTS `application_seq`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `application_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `application_seq`
--

LOCK TABLES `application_seq` WRITE;
/*!40000 ALTER TABLE `application_seq` DISABLE KEYS */;
INSERT INTO `application_seq` VALUES (101);
/*!40000 ALTER TABLE `application_seq` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job`
--

DROP TABLE IF EXISTS `job`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `job` (
  `job_id` int(11) NOT NULL,
  `company` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `deadline` date DEFAULT NULL,
  `experience_level` varchar(255) DEFAULT NULL,
  `job_type` varchar(255) DEFAULT NULL,
  `posted_date` date DEFAULT NULL,
  `salary` double NOT NULL,
  `user_user_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`job_id`),
  KEY `FKtdctvjuwshux1vuw4xk1u92yb` (`user_user_id`),
  CONSTRAINT `FKtdctvjuwshux1vuw4xk1u92yb` FOREIGN KEY (`user_user_id`) REFERENCES `user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job`
--

LOCK TABLES `job` WRITE;
/*!40000 ALTER TABLE `job` DISABLE KEYS */;
INSERT INTO `job` VALUES (1,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(52,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(102,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(152,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(202,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(252,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(302,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(352,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(402,'wesd','oiuytre','cfdfghj','iuyf',NULL,NULL,NULL,NULL,0,NULL),(452,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(502,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(552,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(602,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(652,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(702,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(752,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(802,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(852,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(902,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(952,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1002,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1052,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1102,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1152,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1202,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1252,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1302,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1352,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1402,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1452,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1502,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1552,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1602,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1652,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1702,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1752,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1802,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1852,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1902,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(1952,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2002,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2052,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2102,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2152,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2202,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2252,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2302,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2352,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2402,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2452,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2502,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2552,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2602,'LtiMindtree','Spring Boot and Angular','Hyderabad','Java Developer',NULL,NULL,NULL,NULL,0,NULL),(2653,'LtiMindtree','Selenium Automation','Hyderabad','SDET',NULL,NULL,NULL,NULL,0,NULL),(2702,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2752,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2802,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL),(2852,'Tech Corp','Develop and maintain software','New York','Software Developer',NULL,NULL,NULL,NULL,0,NULL);
/*!40000 ALTER TABLE `job` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_seq`
--

DROP TABLE IF EXISTS `job_seq`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_seq`
--

LOCK TABLES `job_seq` WRITE;
/*!40000 ALTER TABLE `job_seq` DISABLE KEYS */;
INSERT INTO `job_seq` VALUES (2951);
/*!40000 ALTER TABLE `job_seq` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `user_id` bigint(20) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (52,'$2a$10$8J2WUOhl.6I5p8IOxgEJweuUYxexGHrQHHRLBU2c4gSQHYQ8uCa3G','yoshith28','ADMIN'),(102,'$2a$10$Y/EykAlZ/WA3gUEpxoMeIuJo4umB5IHsnkdkAUgO8CBGIn70UVoJm','yoshith28','ADMIN'),(152,'$2a$10$xML5XLidf46nzW4j/RNhBu6RjMyvdmP.OZXtfqibJCRpz0o7CL0zq','rahul','ADMIN'),(202,'$2a$10$zcg213qZQzOe3H15GPbtku5EmRDOsgF3K1xtoPF7qT3uwSwj8/FZW','rahul123','ADMIN'),(252,'$2a$10$B2JUTmxfXHeFLlM.JYBk0OQ3SqnvFy99d.UAOkR6wwWAyam73TYgq','reuben','ADMIN'),(302,'$2a$10$KvqiGDuIMJpWK/5ehqtSE.r7Ec02r6OaK.2OdOtG1vhSPtKdh12.K','boomi','USER');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_applications`
--

DROP TABLE IF EXISTS `user_applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_applications` (
  `user_user_id` bigint(20) NOT NULL,
  `applications_application_id` int(11) NOT NULL,
  UNIQUE KEY `UK_bcn4kcrmci93mxdidhipo1y8h` (`applications_application_id`),
  KEY `FK7mfy3k7xs3pu32mlidovqlgd9` (`user_user_id`),
  CONSTRAINT `FK693txifkhvuohhok2pya677gd` FOREIGN KEY (`applications_application_id`) REFERENCES `application` (`application_id`),
  CONSTRAINT `FK7mfy3k7xs3pu32mlidovqlgd9` FOREIGN KEY (`user_user_id`) REFERENCES `user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_applications`
--

LOCK TABLES `user_applications` WRITE;
/*!40000 ALTER TABLE `user_applications` DISABLE KEYS */;
/*!40000 ALTER TABLE `user_applications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_seq`
--

DROP TABLE IF EXISTS `user_seq`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_seq`
--

LOCK TABLES `user_seq` WRITE;
/*!40000 ALTER TABLE `user_seq` DISABLE KEYS */;
INSERT INTO `user_seq` VALUES (401);
/*!40000 ALTER TABLE `user_seq` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-07-19 20:43:02
