-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Jul 24, 2026 at 03:20 PM
-- Server version: 11.8.8-MariaDB-log
-- PHP Version: 7.2.34

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `u181984996_cityiasacademy`
--

-- --------------------------------------------------------

--
-- Table structure for table `applications`
--

CREATE TABLE `applications` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `phone` varchar(15) NOT NULL,
  `email` varchar(100) NOT NULL,
  `course` varchar(100) NOT NULL,
  `city_state` varchar(100) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `status` enum('pending','approved','rejected') DEFAULT 'pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `applications`
--

INSERT INTO `applications` (`id`, `name`, `phone`, `email`, `course`, `city_state`, `created_at`, `status`) VALUES
(31, 'RUKHSAR KHATOON', '6900400799', 'akhileshme123@gmail.com', 'FREE Coaching Program', 'Kolkata, West Bengal', '2025-08-14 19:24:50', 'approved'),
(54, 'Md Danish', '9718870586', 'danish@gmail.com', 'FREE Coaching Program', 'New Delhi', '2025-08-15 18:12:54', 'approved'),
(59, 'FARHEEN', '9917159153', 'akhtarfarheen668@gmail.com', 'FREE Coaching Program', 'UTTAR PRADESH  (Bareilly )', '2025-08-16 09:55:28', 'approved'),
(65, 'HIBA FATEMA SULEMAN SHAIKH', '8432150379', 'shaikhhumaira686@gmail.com', 'FREE Coaching Program', 'JALNA MAHARASHTRA', '2025-08-17 05:53:16', 'approved'),
(69, 'Rahil Khan', '8865818241', 'rahilkhanx6@gmail.com', 'FREE Coaching Program', 'Aligarh', '2025-08-18 11:20:54', 'approved'),
(71, 'Monisha', '6395852648', 'mznmonisha@gmail.com', 'FREE Coaching Program', 'Muzaffarnagar Uttar Pradesh', '2025-08-18 17:10:54', 'approved'),
(72, 'Ishtaiq ahmed', '9797574891', 'ishtaiqrajput143@gmail.com', 'FREE Coaching Program', 'Jammu and Kashmir', '2025-08-19 17:27:26', 'approved'),
(73, 'Mazhar khan', '7668298990', 'mkhan79692@gmail.com', 'FREE Coaching Program', 'Firozabad ( Uttar Pradesh )', '2025-08-19 17:34:05', 'approved'),
(78, 'Mohammad Hasnain Qasim Qizilbash', '7388298850', 'mohdhasnainqq123@gmail.com', 'FREE Coaching Program', 'Lucknow', '2025-08-19 17:53:27', 'approved'),
(93, 'Alfiya Mehdi', '8960985339', 'alfiyamehdi@gmail.com', 'FREE Coaching Program', 'Lucknow ,Uttar pradesh', '2025-08-19 19:52:47', 'approved'),
(102, 'Kamran baig', '9084749805', 'kamranbaig577@gmail.com', 'FREE Coaching Program', 'Shamli(Uttar Pardesh)', '2025-08-20 05:11:26', 'approved'),
(107, 'Rashid iqbal', '9650950807', 'rashidiqbalsathi@gmail.com', 'FREE Coaching Program', 'Bettiah bihar', '2025-08-20 06:58:22', 'approved'),
(116, 'Nazreen bano', '8188970959', 'nazreenbano8953@gmail.com', 'FREE Coaching Program', 'Pratapgarh, Uttar Pradesh', '2025-08-20 08:31:03', 'approved'),
(118, 'Samreen', '8005703415', 'samreenwarsi09@gmail.com', 'FREE Coaching Program', 'Jodhpur, Rajasthan', '2025-08-20 09:52:52', 'approved'),
(143, 'Aamir khan', '7566117399', 'aamirkhan7272nr@gmail.com', 'FREE Coaching Program', 'Indore  Madhya pardesh', '2025-08-20 19:35:54', 'approved'),
(150, 'Iqra saifi', '9520634785', 'anshamirza175@gmail.com', 'FREE Coaching Program', 'District -Sambhal( UP)', '2025-08-21 14:30:05', 'approved'),
(152, 'SARA KULSUM', '9848231991', 'kulsummm789@gmail.com', 'FREE Coaching Program', 'HYDERABAD', '2025-08-21 16:01:51', 'approved'),
(164, 'MOHD MOINUL HASSAN', '7400931873', 'itsmohi786@gmail.com', 'FREE Coaching Program', 'CHIRIMIRI, CHHATTISGARH', '2025-08-23 10:19:47', 'approved'),
(171, 'MOHD JAVED ALAM', '7081509042', 'javedalam0382@gmail.com', 'FREE Coaching Program', 'Barabanki, Uttar Pradesh', '2025-08-28 09:33:54', 'approved'),
(178, 'Alfiya Sheikh', '9665006960', 'alfiyasheikh254@gmail.com', 'FREE Coaching Program', 'wani', '2025-09-03 05:19:55', 'approved'),
(195, 'Deepika', '7533882123', 'deepikakumari18701@gmail.com', 'FREE Coaching Program', 'Prayagraj', '2025-09-11 15:19:00', 'approved'),
(199, 'Shekh Hazrat', '9560615781', 'hazratshekh429@gmail.com', 'FREE Coaching Program', 'Bihar', '2025-09-11 15:21:25', 'approved'),
(203, 'Syed Farzan Ali', '9927837424', 'syedfarzanali055@gmail.com', 'FREE Coaching Program', 'Bisalpur & Uttar Pradesh', '2025-09-11 15:24:58', 'approved'),
(207, 'Mahroof Ahmed', '6006966211', 'mahroofahmedofficial@gmail.com', 'FREE Coaching Program', 'Jammu and Kashmir', '2025-09-11 15:31:20', 'approved'),
(225, 'Jaibun Nisha', '6299895491', 'jaibunnisha8271@gmail.com', 'Foundation Batch for 12th Pass', 'Giridih Jharkhand', '2025-09-11 16:00:53', 'approved'),
(229, 'Mohd Suhail', '7060387237', 'suhailsuhail65613@gmail.com', 'FREE Coaching Program', 'Meerut UP', '2025-09-11 16:06:10', 'approved'),
(232, 'NAVED KHAN', '7303260055', 'nikhan0055@gmail.com', 'FREE Coaching Program', 'Nuh Haryana', '2025-09-11 16:15:27', 'approved'),
(247, 'Rashida', '7451995038', 'naeemfxtraderpc@gmail.com', 'FREE Coaching Program', 'Ghaziabad', '2025-09-11 17:18:35', 'approved'),
(249, 'AYESHA', '9570548872', 'ayeshaforever14@gmail.com', 'FREE Coaching Program', 'NEW DELHI', '2025-09-11 17:25:38', 'approved'),
(252, 'Muskan Siddiqui', '7985833296', 'muskansidd35@gmail.com', 'FREE Coaching Program', 'Lucknow and uttar Pradesh', '2025-09-11 17:29:51', 'approved'),
(264, 'Mohd umar javed', '8546035997', 'mohdumarjaved3@gmail.com', 'FREE Coaching Program', 'Kalpi Jalaun,up', '2025-09-11 18:44:28', 'approved'),
(284, 'MD AURANGZEB ALAM', '7257863487', 'mdaurangzebalam39@gmail.com', 'FREE Coaching Program', 'Patna bihar', '2025-09-12 06:01:19', 'approved'),
(288, 'Shuja Ur Rahman Ansari', '8545846001', 'qshujaurrahman@gmail.com', 'FREE Coaching Program', 'Lucknow', '2025-09-12 06:11:16', 'approved'),
(292, 'Mohd Salman', '8400695651', 'mohdsalman.aec@gmail.com', 'FREE Coaching Program', 'Sultanpur', '2025-09-12 06:44:50', 'approved'),
(295, 'MOHAMMAD WASEEM', '8869022183', 'mowaseem445@gmail.com', 'FREE Coaching Program', 'BILARI & UTTAR PRADESH', '2025-09-12 08:57:23', 'approved'),
(298, 'RAHIL SAYYED ISRAIl', '8459475780', 'rahilsayyed799@gmail.com', 'FREE Coaching Program', 'YAVTMAAL', '2025-09-12 10:22:08', 'approved'),
(306, 'ASHRAF HUSSAIN', '9365905701', 'ashraf31h@gmail.com', 'FREE Coaching Program', 'ASSAM', '2025-09-12 12:18:04', 'approved'),
(311, 'Arman khan', '9576615314', 'iasaarmankhan0@gmail.com', 'FREE Coaching Program', 'DELHI', '2025-09-12 12:38:53', 'approved'),
(313, 'CHANDPASHA', '9611068089', 'chandpashahodal@gmail.com', 'FREE Coaching Program', 'Gulbarga Karnataka', '2025-09-12 12:49:15', 'approved'),
(321, 'FEROZ KHAN', '6005490783', 'fk999909@gmail.com', 'FREE Coaching Program', 'SAHIBABAD', '2025-09-12 14:09:50', 'approved'),
(325, 'Rajia Khadim', '9101533737', 'rajiakhadim@gmail.com', 'FREE Coaching Program', 'Hooghly- West Bengal', '2025-09-12 15:33:58', 'approved'),
(326, 'Hashim Ali', '9627345689', 'misbahimohdhashim@gmail.com', 'FREE Coaching Program', 'Uttarpradesh', '2025-09-12 15:47:53', 'approved'),
(332, 'Md Kaif', '9693603279', 'mdkaif05042003@gmail.com', 'FREE Coaching Program', 'Vidyapati Nagar & Bihar', '2025-09-12 17:24:22', 'approved'),
(361, 'Aadil Nazir Sheikh', '9186019159', 'sheikhshakir391@gmail.com', 'FREE Coaching Program', 'Srinagar, Jammu and Kashmir', '2025-09-13 06:46:44', 'approved'),
(367, 'Jitendra kumar', '7617630084', 'kumarjitendra3269@gmail.com', 'FREE Coaching Program', 'Uttar Pradesh,(hathrash)', '2025-09-13 08:11:06', 'approved'),
(374, 'Adil imam', '7323809123', 'adilimam455@gmail.com', 'Free UPSC Program', 'Bihar, patna', '2025-09-13 09:03:39', 'approved'),
(394, 'Sayyad Santi', '8867661250', 'santisayyad@gmail.com', 'FREE Coaching Program', 'Bagalkot and Karnataka', '2025-09-13 18:02:12', 'approved'),
(396, 'Rajan Tiwari', '9594850362', 'rt087545@gmail.com', 'FREE Coaching Program', 'Sultanpur uttar pradesh', '2025-09-13 19:18:14', 'approved'),
(397, 'Adil umer Rather', '6006059940', 'aadilumerrather@gmail.com', 'FREE Coaching Program', 'Jammu', '2025-09-13 20:21:29', 'approved'),
(430, 'Abdul Waheed', '8181809249', 'waheedhamid25@gmail.com', 'FREE Coaching Program', 'Mohammadi Kheri ,Uttar Pradesh', '2025-09-14 12:39:49', 'approved'),
(436, 'KHUSHNAWAZ', '9005773321', 'khush55968@gmail.com', 'FREE Coaching Program', 'SHAHJAHANPUR', '2025-09-14 17:13:53', 'approved'),
(440, 'Mohammad Asghar', '9068246373', 'mohammadasghar6373@gmail.com', 'FREE Coaching Program', 'Lucknow', '2025-09-14 18:21:09', 'approved'),
(441, 'afreen khan', '9711633222', 'afreenkhan9427@gmail.com', 'FREE Coaching Program', 'New Delhi', '2025-09-15 00:48:47', 'approved'),
(450, 'zohra khatoon', '8318985998', 'zohra.khatoon4759@gmail.com', 'FREE Coaching Program', 'unnao', '2025-09-15 05:13:54', 'approved'),
(461, 'Faizan Kaisar', '7889952452', 'faizankaisar210@gmail.com', 'FREE Coaching Program', 'Anantnag', '2025-09-15 08:33:33', 'approved'),
(465, 'Jaibun Nisha', '6201471060', 'jaibunisha2004@gmail.com', 'FREE Coaching Program', 'Giridih Jharkhand', '2025-09-15 10:11:15', 'approved'),
(484, 'Ahmad raza', '9837846542', 'ahadmalik7217@gmail.com', 'FREE Coaching Program', 'Uttar pradesh distic moradabad', '2025-09-16 02:55:28', 'approved'),
(499, 'Anash khan', '6267230035', 'anashkhan252003@gmail.com', 'FREE Coaching Program', 'Shahdol Madhya Pradesh', '2025-09-16 05:48:20', 'approved'),
(502, 'Shabana Yasmin', '7587091262', 'knowledgenesttwl@gmail.com', 'FREE Coaching Program', 'Raipur & Chhattisgarh', '2025-09-16 05:58:05', 'approved'),
(508, 'Khushi Chouhan', '9691266834', 'chouhankhushi943@gmail.com', 'FREE Coaching Program', 'Balaghat &Madhya pradesh', '2025-09-16 07:44:48', 'approved'),
(519, 'Arshi', '8887504840', 'arshidel401@gmail.com', 'FREE Coaching Program', 'uttar pradesh', '2025-09-16 16:07:15', 'approved'),
(522, 'Shaikh memuna saheli mohammad salim', '9167702786', 'memuna.x27@gmail.com', 'FREE Coaching Program', 'Mumbai, maharashtra', '2025-09-16 16:44:25', 'approved'),
(547, 'MONIS KHAN FIROZ KHAN', '7507438725', 'moniskhan750743@gmail.com', 'FREE Coaching Program', 'Nashik Maharashtra', '2025-09-17 09:45:22', 'approved'),
(552, 'Sabbir Hassan', '7547083981', 'sabbirhassan235@gmail.com', 'FREE Coaching Program', 'New Delhi', '2025-09-17 16:27:08', 'approved'),
(559, 'ASIF KHAN', '8057626504', 'asifkazimabad@gmail.com', 'FREE Coaching Program', 'Aligarh,uttar pradesh', '2025-09-18 05:58:45', 'approved'),
(573, 'MD SIBTAIN RAZA', '9958112586', 'sibtain1404@gmail.com', 'FREE Coaching Program', 'New delhi', '2025-09-18 10:06:42', 'approved'),
(580, 'NOMAN HUSSAIN', '8853329990', 'officialnomanhussain@gmail.com', 'FREE Coaching Program', 'GORAKHPUR', '2025-09-18 14:04:43', 'approved'),
(581, 'Mohammad Anas Khan', '8052460095', 'anasgkp95@gmail.com', 'FREE Coaching Program', 'Gorakhpur Uttar Pradesh', '2025-09-18 14:08:46', 'approved'),
(586, 'MOHD RAZA', '9891584588', 'mrk2894786@gmail.com', 'FREE Coaching Program', 'Moradabad', '2025-09-19 01:54:31', 'approved'),
(588, 'Ziya Hussain', '9026828390', 'zyaabbas72@gmail.com', 'FREE Coaching Program', 'Lucknow', '2025-09-19 04:30:42', 'approved'),
(590, 'Mohd Afnan', '9627468735', 'afnanalig1373@gmail.com', 'FREE Coaching Program', 'Bijnor, Uttar Pradesh', '2025-09-19 06:15:33', 'approved'),
(591, 'Nida Malik', '7017359586', 'nidamalik70173@gmail.com', 'FREE Coaching Program', 'Khurja district bulandshahr', '2025-09-19 06:31:55', 'approved'),
(594, 'Shuaib Qureshi', '9759949798', 'sq61845@gmail.com', 'Foundation Batch for 12th Pass', 'Meerut uttar pradesh', '2025-09-19 08:46:16', 'approved'),
(597, 'Mohd Hassan', '7466882360', 'mohammadhassan7579988@gmail.com', 'Foundation Batch for 12th Pass', 'Moradabad , Uttar Pradesh', '2025-09-19 09:45:58', 'approved'),
(598, 'Mohammad Ahteshaam', '6389853620', 'ansarifaizan61961@gmail.com', 'FREE Coaching Program', 'Jaunpur', '2025-09-19 10:08:00', 'approved'),
(602, 'shahina parween', '6393011206', 'shahinaparween437@gmail.com', 'FREE Coaching Program', 'bihar', '2025-09-19 13:12:42', 'approved'),
(608, 'Warisha Fatima', '7667185101', 'fatima.warishaaa@gmail.com', 'FREE Coaching Program', 'Aligarh', '2025-09-19 17:10:55', 'approved'),
(616, 'Sharib', '9807175821', 'sharibsheikh99@gmail.com', 'FREE Coaching Program', 'Kanpur , Uttar Pradesh', '2025-09-20 08:59:17', 'approved'),
(622, 'UBAIDULLA SALMANI', '9026877828', 'alimsalmani2000@gmail.com', 'FREE Coaching Program', 'Prayagraj (Allahabad)', '2025-09-20 10:52:33', 'approved'),
(623, 'FAIZAN KHAN', '8687058889', 'faizank1506@gmail.com', 'FREE Coaching Program', 'SHAHJAHANPUR, UTTAR PRADESH', '2025-09-20 11:24:03', 'approved'),
(630, 'pooja sharma', '9205978218', 'sharmapooja69989@gmail.com', 'FREE Coaching Program', 'gaziabad', '2025-09-21 01:34:16', 'approved'),
(656, 'Aiman Fatma', '8937983564', 'aiman.rrh@gmail.com', 'FREE Coaching Program', 'Aligarh', '2025-09-22 06:11:52', 'approved'),
(661, 'Mohammad Nadeem Khan', '9810926681', 'mnkhan544@gmail.com', 'FREE Coaching Program', 'Delhi', '2025-09-22 07:30:49', 'approved'),
(663, 'Kalyanpad sachin vitthalrao', '9405609979', 'kalyanpadsachin@gmail.com', 'FREE Coaching Program', 'Delhi NCR', '2025-09-22 07:39:45', 'approved'),
(666, 'MD JILANI', '7004769171', 'mdjilani04@gmail.com', 'FREE Coaching Program', 'Bokaro steel city and jharkhand', '2025-09-22 08:10:25', 'approved'),
(674, 'Kamya verma', '8920593985', 'mansiverm035@gmail.com', 'FREE Coaching Program', 'Delhi', '2025-09-22 10:30:31', 'approved'),
(702, 'Arif Khan', '9795870802', 'akansarikhan@gmail.com', 'FREE Coaching Program', 'Chandauli & Uttar Pradesh', '2025-09-24 12:42:01', 'approved'),
(704, 'Pooja devi', '9518182520', 'poojaprouche81@gmail.com', 'FREE Coaching Program', 'Haryana (kaithal)', '2025-09-25 03:55:12', 'approved'),
(726, 'Shekhar Atariya', '9027903594', 'shekharatariya190@gmail.com', 'FREE Coaching Program', 'Meerut', '2025-09-30 03:49:49', 'pending'),
(727, 'Khalendar Qureshi', '6360225809', 'khalendarqureshi@gmail.com', 'FREE Coaching Program', 'Hassan Karnataka', '2025-09-30 04:33:36', 'approved'),
(728, 'Khalendar Qureshi', '6360225809', 'khalendarqureshi@gmail.com', 'Foundation Batch for 12th Pass', 'Hassan Karnataka', '2025-09-30 04:35:47', 'pending'),
(729, 'MD MINHAJ AHMAD', '6201022485', 'syedminhajiqubal@gmail.com', 'FREE Coaching Program', 'KATIHAR & BIHAR', '2025-09-30 05:18:27', 'pending'),
(730, 'Mohd Arshad', '8429251701', 'arshadmr741@gmail.com', 'FREE Coaching Program', 'UP bharich', '2025-09-30 15:51:47', 'pending'),
(731, 'Mohd Arshad', '8429251701', 'arshadmr741@gmail.com', 'Foundation Batch for 12th Pass', 'UP bharich', '2025-09-30 15:56:29', 'pending'),
(732, 'BADRUL HAQUE', '9801816152', 'badrulhaq2025@gmail.com', 'FREE Coaching Program', 'West Champaran Bihar', '2025-10-01 02:23:49', 'pending'),
(733, 'BADRUL HAQUE', '9801816152', 'badrulhaq2025@gmail.com', 'Free program', 'West Champaran Bihar', '2025-10-01 02:32:28', 'pending'),
(734, 'Tabassum Aara', '8874258635', 'tabassumaara198@gmail.com', 'FREE Coaching Program', 'Allahabad (Pryagraj)', '2025-10-02 03:55:34', 'pending'),
(735, 'Tabassum sheikh', '7983361877', 'tabbusheikh.com@gmail.com', 'FREE Coaching Program', 'Aligarh', '2025-10-02 06:11:57', 'pending'),
(736, 'Mobashshara Tabassum', '9297710787', 'duriyanayab39@gmail.com', 'FREE Coaching Program', 'Muzaffarpur Bihar', '2025-10-03 13:09:06', 'pending'),
(737, 'Mobashshara Tabassum', '9297710787', 'duriyanayab39@gmail.com', 'Foundation Batch for 12th Pass', 'Muzaffarpur Bihar', '2025-10-03 13:12:25', 'pending'),
(738, 'Sunil Kumar', '8176812156', 'anilkumarraj8485@gmail.com', 'Foundation Batch for 12th Pass', 'Baghuri UP sonbhadra Robertsganj', '2025-10-04 06:04:23', 'pending'),
(739, 'RAJA', '7483467646', 'rajkatti145@gmail.com', 'FREE Coaching Program', 'vijayapure &karnatak', '2025-10-04 07:04:23', 'pending'),
(740, 'Sapana Yadav', '8528868336', 'sy357511@gmail.com', 'FREE Coaching Program', 'Azamgarh', '2025-10-04 15:45:31', 'pending'),
(741, 'SHAHANSHAH ANSARI', '9798821629', 'mransari6218@gmail.com', 'UPSC-CSE', 'GAYA (BIHAR)', '2025-10-05 05:50:41', 'pending'),
(742, 'Samina zikra', '9934195175', 'shamhail@gmail.com', 'FREE Coaching Program', 'Ranchi', '2025-10-05 15:08:31', 'pending'),
(743, 'Manish Kumar', '7644056860', 'manishkumar764405@gmail.com', 'FREE Coaching Program', 'Patna', '2025-10-07 01:44:19', 'pending'),
(744, 'CHANDNI PRAVEEN', '9835574586', 'chandnipraveen078692@gmail.com', 'Foundation Batch for 12th Pass', 'BIHAR', '2025-10-07 09:19:01', 'pending'),
(745, 'Mohd Sahib', '9412467232', 'sahibmohd055@gmail.com', 'FREE Coaching Program', 'Delhi', '2025-10-07 13:03:46', 'pending'),
(746, 'KURESHI SHAHEJADHUSEN SALIMMIYA', '9909481344', 'shehzadk1318@gmail.com', 'FREE Coaching Program', 'AHMEDABAD,GUJARAT', '2025-10-07 13:53:30', 'pending'),
(747, 'Sharmin Idrisi', '9820009853', 'sharminidrisi8@gmail.com', 'FREE Coaching Program', 'Mumbai, Maharashtra', '2025-10-07 13:54:00', 'pending'),
(748, 'ASHRAF SHAMSI', '7070704287', 'mdabdullahaziz738@gmail.com', 'Foundation Batch for 12th Pass', 'Delhi', '2025-10-07 14:48:54', 'pending'),
(749, 'Azeem Mohammad', '6398757210', 'aali1611746@gmail.com', 'FREE Coaching Program', 'Bareilly Uttar Pradesh', '2025-10-07 23:40:24', 'pending'),
(750, 'English', '9458434264', 'english.jnu2022@gmail.com', 'FREE Coaching Program', 'Baghpat, Uttar Pradesh', '2025-10-08 03:07:15', 'approved'),
(751, 'English', '9458091929', 'english.jnu2022@gmail.com', 'Foundation Batch for 12th Pass', 'Baghpat, Uttar Pradesh', '2025-10-08 03:13:37', 'pending'),
(752, 'PRINCE GAUTAM', '7830546427', 'princesingh783060@gmail.com', 'FREE Coaching Program', 'UTTAR PRADESH', '2025-10-08 17:03:55', 'pending'),
(753, 'Savita kumari', '9508994966', 'kumarisavita12877@gmail.com', 'FREE Coaching Program', 'Madhupur jharkhand', '2025-10-11 04:03:13', 'pending'),
(754, 'Sayma Ansari', '7906784284', 'sayma.ansari36@gmail.com', 'Foundation Batch for 12th Pass', 'Firozabad, Uttar Pradesh', '2025-10-14 11:12:12', 'pending'),
(755, 'AKRAM RAJA', '8934021936', 'akramraja78638@gmail.com', 'Foundation Batch for 12th Pass', 'Kushinagar up', '2025-10-19 06:20:39', 'pending'),
(756, 'Dharmendra Kumar', '9315024495', 'dharmendrakymara068@gmail.com', 'UPSC preparation', 'Uttar Pradesh and district hardoi', '2025-10-19 11:16:18', 'pending'),
(758, 'Rita Singh', '9634243623', 'himanshurajput819193@gmail.com', 'FREE Coaching Program', 'Aligarh', '2025-10-22 02:16:35', 'pending'),
(759, 'Sania', '8099099488', 'sania79854@gmail.com', 'Foundation Batch for 12th Pass', 'Hyderabad telangana', '2025-10-27 07:49:14', 'pending'),
(760, 'Sania', '8099099488', 'sania79854@gmail.com', 'FREE Coaching Program', 'Hyderabad telangana', '2025-10-27 07:50:35', 'pending'),
(761, 'Mahabunnisa', '8960920345', 'fk1074547@gmail.com', 'IAS', 'Utter pradesh', '2025-10-31 04:29:35', 'pending'),
(762, 'AKRAM RAJA', '8934021936', 'akramraja78638@gmail.com', 'FREE Coaching Program', 'Kushinagar up', '2025-11-02 05:23:50', 'approved'),
(763, 'AKRAM RAJA', '8934021936', 'akramraja78638@gmail.com', 'Upsc', 'Aligarh up', '2025-11-02 05:35:40', 'pending'),
(764, 'Happy Singh', '7508995833', 'happysingh86552@gmail.com', 'FREE Coaching Program', 'Ludhiana & Punjab', '2025-11-02 17:47:49', 'pending'),
(765, 'ganesh pamar', '8657924197', 'ganeshpamar337@gmail.com', 'Foundation Batch for 12th Pass', 'vile parle east', '2025-11-03 10:28:36', 'pending'),
(766, 'Prashant Mahawar', '7240578982', 'mahawarprashant123@gmail.com', 'FREE Coaching Program', 'Ajmer', '2025-11-03 15:01:52', 'pending'),
(767, 'Dharmendra Kumar', '9315024495', 'dharmendrakymara068@gmail.com', 'FREE Coaching Program', 'Uttarpradesh and district hardoi', '2025-11-04 02:35:49', 'pending'),
(768, 'Wajahat Mushtaq', '6005864845', 'wajahat1296@gmail.com', 'FREE Coaching Program', 'Jammu and kashmir', '2025-11-04 09:06:16', 'pending'),
(769, 'Lavkush kumar', '9627091270', 'lavkushkk1980@gmail.com', 'FREE Coaching Program', 'Aligarh', '2025-11-08 15:32:32', 'pending'),
(770, 'Sahil rai', '9301126260', 'raisahil64689@gmail.com', 'FREE Coaching Program', 'Niwari mp', '2025-11-11 10:07:53', 'pending'),
(771, 'Loknath kumar', '7634896854', 'loknathkumar334@gmail.com', 'FREE Coaching Program', 'Vaishali', '2025-11-12 16:36:00', 'pending'),
(772, 'Md afzal Kareem', '8777438644', 'ugstudy8@gmail.com', 'FREE Coaching Program', 'Howrah', '2025-11-18 13:13:39', 'pending'),
(773, 'Md afzal Kareem', '8777438644', 'ugstudy8@gmail.com', 'Free coaching programme', 'Howrah', '2025-11-18 13:58:40', 'pending'),
(774, 'Monika Rathi', '7017125633', 'monikarathi2390@gmail.com', 'FREE Coaching Program', 'Chandpur, uttarpradesh', '2025-11-23 03:53:01', 'pending'),
(775, 'Hashmi khatoon', '9044422866', 'hashmisafdar85@gmail.com', 'FREE Coaching Program', 'lucknow', '2025-12-09 09:37:01', 'pending'),
(776, 'Abhinandan Kumar', '8252973540', 'hindivibhagbbau@gmail.com', 'Foundation Batch for 12th Pass', 'Samastipur, bihar', '2025-12-11 12:03:58', 'pending'),
(777, 'Md Haider', '9368910161', 'mdhaidar2000786@gmail.com', 'FREE Coaching Program', 'Bihar', '2025-12-11 14:10:28', 'pending'),
(778, 'Kamaruddin', '8076571985', 'rrbop021@gmail.com', 'FREE Coaching Program', 'Maharajganj, uttar pradesh', '2025-12-11 15:10:06', 'pending'),
(779, 'Saif Ali', '9528874469', 'saif9023884@gmail.com', 'FREE Coaching Program', 'Bihar', '2025-12-11 15:17:59', 'pending'),
(780, 'Mohd irfan', '7503110183', 'va789337@gmail.com', 'FREE Coaching Program', 'MORADABAD', '2025-12-11 15:40:34', 'pending'),
(781, 'Imran Khan', '8107361643', 'noumanimran0990@gmail.com', 'FREE Coaching Program', 'Bihar', '2025-12-11 15:59:07', 'pending'),
(782, 'Imran Khan', '8107361643', 'noumanimran0990@gmail.com', 'Prelims points of view', 'Bihar', '2025-12-11 16:03:35', 'pending'),
(783, 'MD SHADAB ALAM', '7292887270', 'shadabkne0223@gmail.com', 'FREE Coaching Program', 'Kishanganj Bihar', '2025-12-11 16:25:53', 'pending'),
(784, 'Zeeshan Ahmad', '9169188099', 'mariyamkhan2345@gmail.com', 'FREE Coaching Program', 'Delhi', '2025-12-11 16:59:26', 'pending'),
(785, 'Tahira khatoon', '8630362892', 'tahirakhatoonbdn768@gmail.com', 'FREE Coaching Program', 'Budaun,Uttar Pradesh', '2025-12-12 03:46:30', 'pending'),
(786, 'NAJIYA PARWEEN', '7903303794', '003najiyaparween@gmail.com', 'FREE Coaching Program', 'Ranchi, jharkhand', '2025-12-12 04:25:28', 'pending'),
(787, 'Mohd Fahad', '8864919430', 'ghazimohdfahad@gmail.com', 'FREE Coaching Program', 'Aligarh Uttar Pradesh', '2025-12-12 06:47:53', 'pending'),
(788, 'Sarfraj Siddique', '8933841887', 'sarfrajsiddique00786@gmail.com', 'FREE Coaching Program', 'Kushinagar & Uttar pradesh', '2025-12-12 09:32:54', 'pending'),
(789, 'Ragini Singh', '6306590973', 'si1968562@gmail.com', 'Foundation Batch for 12th Pass', 'Sultanpur up', '2025-12-12 09:54:43', 'pending'),
(790, 'Kavita', '9259473125', 'om818105@gmail.com', 'FREE Coaching Program', 'Mathura & uttarpradesh', '2025-12-12 11:20:51', 'pending'),
(791, 'Sana', '9548317807', 'mohmmadamirabbad07860786@gmail.com', 'FREE Coaching Program', 'Aligarh', '2025-12-12 11:31:54', 'pending'),
(792, 'Minhaz Alam', '8271202100', 'minhazalam150507@gmail.com', 'Foundation Batch for 12th Pass', 'Siwan ,Bihar', '2025-12-12 13:38:17', 'pending'),
(793, 'Tabbu khan', '9971180210', 'tabbukhan9354@gmail.com', 'FREE Coaching Program', 'Delhi', '2025-12-12 14:44:18', 'pending'),
(794, 'Jatin Sheshan', '8267070601', 'sheshanjatin@gmail.com', 'FREE Coaching Program', 'Firozabad,UP', '2025-12-12 15:27:02', 'pending'),
(795, 'Md Abdul Alam', '7282007047', 'alammdabdul36@gmail.com', 'Foundation Batch for 12th Pass', 'Bihar', '2025-12-12 18:18:40', 'pending'),
(796, 'Ali Ahamad', '7270050665', 'aliaham910@gmail.com', 'FREE Coaching Program', 'Varanasi', '2025-12-13 01:58:50', 'pending'),
(797, 'Ali Ahamad', '7270050665', 'aliaham910@gmail.com', 'Foundation Batch for 12th Pass', 'Varanasi', '2025-12-13 02:01:37', 'pending'),
(798, 'Alkaif jaidi', '7878269347', 'alkaifzaidi769@gmail.com', 'FREE Coaching Program', 'Hindaun city', '2025-12-13 02:50:49', 'pending'),
(799, 'Alkaif jaidi', '7878269347', 'alkaifzaidi769@gmail.com', 'Foundation Batch for 12th Pass', 'Hindaun city', '2025-12-13 02:51:29', 'pending'),
(800, 'MOHSIN RAMZAN MALIK', '7006538473', 'mohsinmalik.mm52@gmail.com', 'FREE Coaching Program', 'Srinagar jammu and kashmir', '2025-12-13 08:11:46', 'pending'),
(801, 'Sandhya', '9259090408', 'sandhyachaudhary8392@gmail.com', 'FREE Coaching Program', 'ALIGARH', '2025-12-13 09:18:24', 'pending'),
(802, 'MD TANWEER ALAM', '7903034522', 't4tanweer22@gmail.com', 'FREE Coaching Program', 'Dhanbad', '2025-12-13 13:11:36', 'pending'),
(803, 'SHAYMA', '9715000730', 'aalishkhan9045@gmail.com', 'FREE Coaching Program', 'SHAMLI  UP', '2025-12-13 14:40:34', 'pending'),
(804, 'Aaysha', '9758645910', 'shoyabalam251@gmail.com', 'FREE Coaching Program', 'Saharanpur, Uttar Pradesh', '2025-12-13 16:42:52', 'pending'),
(805, 'AIZAZ KHAN', '9557829665', 'aizazkhan09641@gmail.com', 'FREE Coaching Program', 'Aligarh', '2025-12-14 06:08:08', 'pending'),
(806, 'Mohd aaftab', '9193457695', 'mo.aaftab568@gmail.com', 'FREE Coaching Program', 'Aligarh', '2025-12-14 08:09:18', 'pending'),
(807, 'Mohd aaftab', '9193457695', 'mo.aadtab@gmail.com', 'Foundation Batch for 12th Pass', 'UPSC Aligarh', '2025-12-14 08:17:06', 'pending'),
(808, 'Kashish khan malik', '9956135709', 'kashishkhanmalik@gmail.com', 'FREE Coaching Program', 'South Delhi', '2025-12-14 15:35:23', 'pending'),
(809, 'Kashish khan malik', '9956135709', 'kashishkhanmalik@gmail.com', 'UPSC', 'South Delhi', '2025-12-14 15:37:36', 'pending'),
(810, 'Mehvish usmani', '9827784590', 'mehvishushmani@gmail.com', 'FREE Coaching Program', 'Morena mp', '2025-12-15 16:17:49', 'pending'),
(811, 'Mohd mosharraf', '9696712347', 'mohdmohdmosharraf@gmail.com', 'FREE Coaching Program', 'Uttar pardesh, Mau', '2025-12-16 04:33:51', 'pending'),
(812, 'SHAZIYA NAAZ', '9152885991', 'shaziyakkhankhan@gmail.com', 'FREE Coaching Program', 'Aligharh', '2025-12-16 13:05:18', 'pending'),
(813, 'Aftab Rahim shaikh', '9405445877', 'aftabshaikh787777@gmail.com', 'FREE Coaching Program', 'Jalgaon maharashtra', '2025-12-16 18:09:21', 'pending'),
(814, 'Afreen Fatma Siddiqui', '8085489137', 'fatimafreen540@gmail.com', 'FREE Coaching Program', 'Chindwara  , Madhya Pradesh', '2025-12-17 05:42:03', 'approved'),
(815, 'muskan shaikh', '8080505548', 'muskanshaikh29072000@gmail.com', 'FREE Coaching Program', 'Maharashtra', '2025-12-18 05:03:34', 'pending'),
(816, 'MD SOHRAB ALI', '8227932356', 'mdsohrabali021@gmail.com', 'FREE Coaching Program', 'Ara BIHAR', '2025-12-18 05:25:28', 'pending'),
(817, 'Maryam', '7982071709', 'maryamfatma985@gmail.com', 'FREE Coaching Program', 'Delhi', '2025-12-18 06:43:40', 'pending'),
(818, 'Ayan khan', '9140013669', 'ayanaslam9140@gmail.com', 'FREE Coaching Program', 'Kanpur  dehat', '2025-12-19 01:52:27', 'pending'),
(819, 'Ayan khan', '9140013669', 'ayanaslam9140@gmail.com', 'PCS', 'Uttar Pradesh', '2025-12-19 08:36:04', 'pending'),
(820, 'Ayan khan', '9140013669', 'ayanaslam9140@gmail.com', 'Foundation Batch for 12th Pass', 'Kanpur dehat', '2025-12-19 12:35:11', 'pending'),
(821, 'Abu Osama', '7079503028', 'abuosama4568@gmail.com', 'Foundation Batch for 12th Pass', 'East Champaran', '2025-12-22 13:14:00', 'pending'),
(822, 'Tanvee', '9084929089', 'tanveeansari9084@gmail.com', 'FREE Coaching Program', 'Town and post Shishgarh (Uttar Pradesh)', '2025-12-27 16:18:06', 'pending'),
(823, 'Afiya Hussain', '9991082666', 'hussainsania717@gmail.com', 'FREE Coaching Program', 'Haryana', '2025-12-30 10:29:07', 'pending'),
(824, 'ROSTAM ALI', '7482933371', 'rostamali617@gmail.com', 'FREE Coaching Program', 'PATNA  BIHAR', '2026-01-02 05:25:58', 'pending'),
(825, 'ROSTAM ALI', '7482933371', 'rostamali617@gmail.com', 'Foundation Batch for 12th Pass', 'PATNA  BIHAR', '2026-01-02 05:33:48', 'pending'),
(826, 'Vikrant', '9958891795', 'vs9401399@gmail.com', 'FREE Coaching Program', 'Delhi', '2026-01-02 14:11:27', 'pending'),
(827, 'Error', '9950996806', 'hknggbnn@gmail.com', 'Foundation Batch for 12th Pass', 'Up sha', '2026-01-02 19:16:56', 'pending'),
(828, 'Uttam Yadav', '9468287878', 'uttam123411yadav@gmail.com', 'FREE Coaching Program', 'Rewari Haryana', '2026-01-03 01:08:51', 'pending'),
(829, 'Zaid bin jamal', '7643944712', 'mdzaidjamal0786@gmail.com', 'Foundation Batch for 12th Pass', 'Bihar', '2026-01-04 18:58:00', 'pending'),
(830, 'Zaid bin jamal', '7643944712', 'mdzaidjamal0786@gmail.com', 'FREE Coaching Program', 'Bihar', '2026-01-04 19:00:11', 'pending'),
(831, 'Umme kulsum', '9956844291', 'http.ummekulsum@gmail.com', 'Foundation Batch for 12th Pass', 'Jahangir ganj Ambedkar NagarUtter Pradesh', '2026-01-06 15:25:27', 'pending'),
(832, 'Aaditya Tripathi', '7209810855', 'tripathiaditya0501@gmail.com', 'FREE Coaching Program', 'Dhanbad', '2026-01-12 09:15:54', 'pending'),
(833, 'Mohd Shariq', '9140381430', 'shariqde20@gmail.com', 'FREE Coaching Program', 'Lucknow', '2026-01-13 07:09:12', 'pending'),
(834, 'Km Rajnesh', '7817981671', 'rajeshgudmai051@gmail.com', 'FREE Coaching Program', 'Aligarh (UP)', '2026-01-13 16:11:25', 'pending'),
(835, 'Shweta jaiswal', '8814887239', 'shwetajaiswal1072001@gmail.com', 'FREE Coaching Program', 'Dildarnagar, up', '2026-01-27 07:27:48', 'pending'),
(836, 'Naaz', '9667128840', 'naazchoudhary54@gmail.com', 'FREE Coaching Program', 'East Delhi', '2026-01-29 10:54:04', 'pending'),
(837, 'Shweta jaiswal', '8814887239', 'shwetajaiswal1072001@gmail.com', 'Foundation Batch for 12th Pass', 'Dildarnagar, up', '2026-01-29 12:33:33', 'pending'),
(838, 'Riya Pandey', '6393261615', 'riya.pandey301198@gmail.com', 'FREE Coaching Program', 'varanasi , Uttar Pradesh', '2026-02-07 12:07:22', 'pending'),
(839, 'Fahad Shaikh', '9372427930', 'skfahad846@gmail.com', 'FREE Coaching Program', 'Aligarh up', '2026-02-09 10:40:57', 'pending'),
(840, 'Prachi', '9310952524', 'ps378177@gmail.com', 'Foundation Batch for 12th Pass', 'Ghaziabad  utter pardesh', '2026-02-17 09:19:20', 'pending'),
(841, 'Prachi', '9310952524', 'ps378177@gmail.com', 'FREE Coaching Program', 'Ghaziabad utter pardesh', '2026-02-17 09:23:34', 'pending'),
(842, 'Ramji Mishra', '9335581930', 'mishraramji806@gmail.com', 'FREE Coaching Program', 'Fatehpur', '2026-02-22 09:53:09', 'pending'),
(843, 'Prassan kumar', '7652031671', 'prassanshukla1990@gmail.com', 'FREE Coaching Program', 'Mahoba and uttar pradesh', '2026-03-04 04:35:05', 'pending'),
(844, 'Sonam', '7302244406', 'sonamirfan29@gmail.com', 'FREE Coaching Program', 'Aligarh', '2026-03-05 14:46:38', 'approved'),
(845, 'kawalpreet singu', '7657832634', 'kawalbhathal@gmail.com', 'Foundation Batch for 12th Pass', 'budhlada', '2026-03-06 11:19:30', 'pending'),
(846, 'Mohd Shariq', '9140381430', 'shariqde20@gmail.com', 'Ias', 'Lucknow', '2026-03-08 18:39:43', 'pending'),
(847, 'Shohib Bashir', '6005042027', 'shohibbashir1021@gmail.com', 'FREE Coaching Program', 'J&K', '2026-03-14 13:06:40', 'pending'),
(848, 'Shohib Bashir', '6005042027', 'shohibbashir1021@gmail.com', 'Foundation Batch for 12th Pass', 'J&K', '2026-03-14 13:09:27', 'pending'),
(849, 'Sonam', '7302244406', 'sonamirfan29@gmail.com', 'Foundation Batch for 12th Pass', 'Aligarh', '2026-03-15 19:43:53', 'pending'),
(850, 'Ajnoor Raza', '6287388847', 'razaajnoor@gmail.com', 'Foundation Batch for 12th Pass', 'Muzaffarpur, Bihar', '2026-03-16 00:01:09', 'pending'),
(851, 'Manisha singh', '7838214843', 'ru339993@gmail.com', 'FREE Coaching Program', 'Ghaziabad', '2026-03-22 11:24:36', 'pending'),
(852, 'Mohd Abushad', '7080620310', 'abushadazmi823@gmail.com', 'FREE Coaching Program', 'Azamgarh, Uttar Pradesh', '2026-03-23 06:57:08', 'approved'),
(853, 'Tamanna Khalid', '8491854423', 'tamannakhalid07@gmail.com', 'FREE Coaching Program', 'Jammu and Kashmir', '2026-03-23 14:53:00', 'pending'),
(854, 'Sanjay', '8081827208', 'sanjaysrrock@gmail.com', 'FREE Coaching Program', 'Fatehpur', '2026-03-27 15:57:32', 'pending'),
(855, 'Ashish Kumar jha', '8668579119', 'nilugjha@gmail.com', 'Foundation Batch for 12th Pass', 'Bihar', '2026-03-30 18:39:16', 'pending'),
(856, 'AQUIB KHAN', '9953308456', 'aquibharunkhan08@gmail.com', 'FREE Coaching Program', 'SIWAN BIHAR', '2026-04-03 18:38:56', 'pending'),
(857, 'Pawan Kumar', '8604615476', 'pawank67955@gmail.com', 'FREE Coaching Program', 'Ghazipur', '2026-04-03 19:51:04', 'pending'),
(858, 'MOHD ABUSHAD', '7080620310', 'abushadazmi823@gmail.com', 'Foundation Batch for 12th Pass', 'Azamgarh', '2026-04-04 10:12:40', 'pending'),
(859, 'TABAS SUM NISHA', '8853637880', 'nishatabassum408@gmail.com', 'FREE Coaching Program', 'GORAKHPUR', '2026-04-05 08:01:31', 'approved'),
(860, 'Arman Khan', '9720470514', 'armankhan44513@gmail.com', 'FREE Coaching Program', 'Shamli, Uttar Pradesh', '2026-04-06 06:03:40', 'pending'),
(861, 'Ganga', '7037745045', 'uttamveer3862@gmail.com', 'FREE Coaching Program', 'Block Chandaus&Up', '2026-04-06 06:43:37', 'pending'),
(862, 'Kaukawala zainab mustufa', '8849468253', 'zraj51694@gmail.com', 'FREE Coaching Program', 'Kauka', '2026-04-06 11:51:04', 'pending'),
(863, 'Naunihal', '8445078659', 'naunihalsingh764@gmail.com', 'Foundation Batch for 12th Pass', 'Aligarh Uttar Pradesh', '2026-04-17 17:45:10', 'pending'),
(864, 'Avinash ahari', '7727994899', 'priynkameena1122meena@gmail.com', 'FREE Coaching Program', 'Udaipur', '2026-04-23 01:15:57', 'pending'),
(865, 'Aiman Afridi', '9519938901', 'aimyafridi0786@gmail.com', 'FREE Coaching Program', 'Lucknow', '2026-04-24 17:42:08', 'pending'),
(866, 'Shaikh Sahaf Ahmed', '9423887315', 'shaikhsahaafahmed6@gmail.com', 'FREE Coaching Program', 'Aurangabad (Maharashtra)', '2026-04-24 22:58:38', 'pending'),
(867, 'MOHD SALMAN KHAN', '6388278674', 'mohdsalman95322@gmail.com', 'FREE Coaching Program', 'Lucknow', '2026-04-27 09:01:33', 'pending'),
(868, 'Neha singh', '8448426838', 'neha58.nandani@gmail.com', 'Foundation Batch for 12th Pass', 'Delhi', '2026-04-29 10:27:03', 'pending'),
(869, 'Neha singh', '8448426838', 'neha58.nandani@gmail.com', 'FREE Coaching Program', 'Delhi', '2026-04-29 10:28:21', 'pending'),
(870, 'Kumar', '7302101845', 'nomail@gmail.com', 'Foundation Batch for 12th Pass', 'Delhi', '2026-05-01 07:21:07', 'pending'),
(871, 'Sarwar Alam', '9576970098', 'sarwaralamvbu123@gmail.com', 'Foundation Batch for 12th Pass', 'Purnea bihar', '2026-05-02 13:18:15', 'pending'),
(872, 'Sarwar Alam', '9576970098', 'sarwaralamvbu123@gmail.com', 'FREE Coaching Program', 'Purnea bihar', '2026-05-02 13:19:34', 'pending'),
(873, 'Rimsha mirza', '8937807709', 'rimshamirza879@gmail.com', 'FREE Coaching Program', 'Up meerut', '2026-05-07 18:20:54', 'pending'),
(874, 'Masuque', '8795873966', 'kaunaingazal@gmail.com', 'FREE Coaching Program', 'Araria Bihar', '2026-05-10 12:28:01', 'pending'),
(875, 'Masuque Reza', '8795873966', 'kaunaingazal@gmail.com', 'Foundation Batch for 12th Pass', 'Araria Bihar', '2026-05-10 12:35:26', 'pending'),
(876, 'Sahil Khan', '9899100721', 'sahilkhan01267@gmail.com', 'FREE Coaching Program', 'Tauru', '2026-05-10 18:51:37', 'pending'),
(877, 'Nofiya Ansari', '9166749565', 'nofiyaansari0@gmail.com', 'FREE Coaching Program', 'Fatehpur Shekhawati', '2026-05-11 04:39:43', 'pending'),
(878, 'Sk Mokleshuddin Ahamed', '8918983367', 'skmokleshuddinahamed@gmail.com', 'FREE Coaching Program', 'Kolkata,Wets Bengal', '2026-05-12 18:10:08', 'pending'),
(879, 'Nakul Yaduvendu', '9012189315', 'nakulyaduvendu@gmail.com', 'FREE Coaching Program', 'Aligarh, Uttar Pradesh', '2026-05-13 03:09:49', 'pending'),
(880, 'Nakul Yaduvendu', '9012189315', 'nakulyaduvendu@gmail.com', 'Coaching Program', 'Aligarh, Uttar Pradesh', '2026-05-13 03:13:30', 'pending'),
(881, 'MOHAMMAD SHAHID ANSARI', '9129942207', 'sayhamali4@gmail.com', 'Foundation Batch for 12th Pass', 'khalilabad', '2026-05-14 18:36:32', 'pending'),
(882, 'Hashmi Khatoon', '9044422866', 'hashmisafdar85@gmail.com', 'Foundation Batch for 12th Pass', 'Bachhrawan', '2026-05-16 06:22:27', 'pending'),
(883, 'Hashmi Khatoon', '9044422866', 'hashmikhatoon9@gmail.com', 'Coaching Program', 'Raebareli', '2026-05-16 06:39:16', 'pending'),
(884, 'HASHMI KHATOON', '9956937690', 'hashmisafdar85@gmail.com', 'Coaching Program', 'Raebareli', '2026-05-16 07:18:04', 'pending'),
(885, 'Hashmi Khatoon', '9956937690', 'hashmisafdar85@gmail.com', 'free ias coaching', 'Bachhrawan', '2026-05-16 07:21:23', 'pending'),
(886, 'Md shahnawaz Alam', '7797746894', 'mdshahnawazalam6779@gmail.com', 'FREE Coaching Program', 'Islampur', '2026-05-17 15:44:54', 'pending'),
(887, 'Warisha Fatima', '7667185101', 'fatima.warishaaa@gmail.com', 'Coaching Program', 'Dumka jharkhand', '2026-05-20 11:06:26', 'pending'),
(888, 'Mohd Junaid', '9779471765', 'mjunaid3415@gmail.com', 'Foundation Batch for 12th Pass', 'Rudrapur (Uttarakhand)', '2026-05-24 19:10:27', 'pending'),
(889, 'MOHD Sahil', '9084404369', 'mohdsahil4369@gmail.com', 'FREE Coaching Program', 'Hapur Utter Pradesh', '2026-05-27 04:58:08', 'pending'),
(890, 'Parvej khan', '8604722623', 'parvejk801@gmail.com', 'FREE Coaching Program', 'Amethi up', '2026-05-31 10:20:45', 'pending'),
(891, 'Sadiya Afroj', '8957600025', 'afrojsadiya5@gmail.com', 'Foundation Batch for 12th Pass', 'FAZILNAGR , Uttar Pradesh', '2026-06-01 18:56:32', 'pending'),
(892, 'MOHD SAHIL', '9084404369', 'mohdsahil4369@gmail.com', 'Foundation Batch for 12th Pass', 'Hapur', '2026-06-03 06:33:52', 'pending'),
(893, 'MOHD SAHIL', '9084404369', 'mohdsahil4369@gmail.com', 'Coaching Program', 'Hapur', '2026-06-03 06:37:04', 'pending'),
(894, 'Mohd Junaid', '9779471765', 'mohdjunaid3415@gmail.com', 'Coaching Program', 'Rudrapur (uttarakhand)', '2026-06-04 05:26:59', 'pending'),
(895, 'Chaman Parveen', '7818070675', 'ammanmalik523@gmail.com', 'FREE Coaching Program', 'Moradabad', '2026-06-09 04:16:06', 'pending'),
(896, 'chaman parveen', '7818070675', 'ammanmalik523@gmail.com', 'Foundation Batch for 12th Pass', 'moradabad uattar pradesh', '2026-06-09 04:39:14', 'pending'),
(897, 'Chaman parveen', '6398079564', 'chamanmalik786@gmail.com', 'FREE Coaching Program', 'Tanda Amarpur', '2026-06-09 04:56:07', 'pending'),
(898, 'Chaman parveen', '6398079564', 'chamanmalik786@gmail.com', 'Foundation Batch for 12th Pass', 'Tanda Amarpur', '2026-06-09 06:05:50', 'pending'),
(899, 'MOHD NAVED ALALM', '9105770950', '2001navedalam@gmail.com', 'FREE Coaching Program', 'MORADABAD', '2026-06-09 17:36:24', 'pending'),
(900, 'MD AURANGZEB ALAM', '7257863487', 'mdaurangzebalam3487@gmail.com', 'Coaching Program', 'Madhuban bihar', '2026-06-10 12:43:41', 'pending'),
(901, 'Mohd Junaid', '9779471765', 'mohdjunaid3415@gmail.com', 'FREE Coaching Program', 'Rudrapur (Uttarakhand)', '2026-06-12 13:17:51', 'pending'),
(902, 'ankit malakar', '9602928471', 'ankitmalakar001@gmail.com', 'FREE Coaching Program', 'Ajmer rajsthan', '2026-06-13 02:31:30', 'pending'),
(903, 'Laiba', '9310100794', 'laibasaalim@gmail.com', 'FREE Coaching Program', 'Delhi', '2026-06-15 12:04:52', 'pending'),
(904, 'Laiba', '9310100794', 'laibasaalim@gmail.com', 'Upsc Coaching Pre and Mains and Interview', 'Delhi', '2026-06-15 12:08:50', 'pending'),
(905, 'Laiba', '9136190941', 'laibasaalim@gmail.com', 'Coaching Program', 'Delhi', '2026-06-15 12:17:05', 'pending'),
(906, 'Maryam', '7982071709', 'maryamfatma985@gmail.com', 'Foundation Batch for 12th Pass', 'Delhi', '2026-06-18 06:28:04', 'pending'),
(907, 'Hiba Fatima', '9918800446', 'hibaupsc@gmail.com', 'FREE Coaching Program', 'Lucknow', '2026-06-18 13:55:40', 'pending'),
(908, 'MOHD SAHIL', '9084404369', 'mohdsahil4369@gmail.com', 'IAS pcs', 'Hapur Utter Pradesh', '2026-06-21 06:31:04', 'pending'),
(909, 'Chaman Parveen', '9389032488', 'ammanmalik195@gmail.com', 'FREE Coaching Program', 'Moradabad Uttar Pradesh', '2026-06-22 04:41:29', 'pending'),
(910, 'Chaman Parveen', '9389032488', 'ammanmalik523@gmail.com', 'Coaching Program', 'Moradabad Uattar Pradesh', '2026-06-22 05:27:15', 'pending'),
(911, 'Mohd Junaid', '8755057704', 'mjunaid3415@gmail.com', 'Coaching Program', 'Rudrapur, Uttarakhand', '2026-06-27 16:38:34', 'pending'),
(912, 'Zaid Abdullah Siddiqui', '8923244315', 'zaidabdullah589@gmail.com', 'Coaching Program', 'Aligarh', '2026-07-04 07:25:57', 'pending'),
(913, 'Zaid Abdullah Siddiqui', '8923244315', 'zaidabdullah589@gmail.com', 'FREE Coaching Program', 'Aligarh', '2026-07-04 07:26:48', 'pending'),
(914, 'Zaid Abdullah Siddiqui', '8923244315', 'zaidabdullah589@gmail.com', 'Foundation Batch for 12th Pass', 'Aligarh', '2026-07-04 07:29:07', 'pending'),
(915, 'Mehek Fatima', '9131703164', 'mehekf789@gmail.com', 'FREE Coaching Program', 'Burhanpur Mp', '2026-07-04 14:47:04', 'pending'),
(916, 'Farhaan Ahmad', '8210360575', 'ifarruqh@gmail.com', 'FREE Coaching Program', 'Patna and Bihar', '2026-07-06 14:29:49', 'pending'),
(917, 'Ummiswaliya Hasimsab Mulla', '9632074048', 'mullaparveen540@gmail.com', 'FREE Coaching Program', 'Karnataka', '2026-07-07 04:52:56', 'pending'),
(918, 'Shabnoor Jahan', '9517676039', 'jahan10203040@gmail.com', 'FREE Coaching Program', 'Hardoi Uttar Pradesh', '2026-07-07 11:23:09', 'pending'),
(919, 'Md Farhan', '8218042671', 'mohammadfarhancregroup@gmail.com', 'FREE Coaching Program', 'Rampur', '2026-07-10 09:38:24', 'pending'),
(929, 'ismail karim', '6209120918', 'mumma8615@gmail.com', 'Coaching Program', 'araria bihar', '2026-07-11 10:31:59', 'approved'),
(951, 'Chaman Parveen', '7818070675', 'ammanmalikmalik523@gmail.com', 'Coaching Program', 'Moradabad Uattar Pradesh', '2026-07-12 14:29:36', 'approved'),
(953, 'Techs Beta', '8802228444', 'techsbeta@gmail.com', 'Foundation Batch for 12th Pass', 'NEW DELHI', '2026-07-13 13:31:24', 'pending'),
(954, 'Ananth', '7299344333', 'anandhthangam03@gmail.com', 'Coaching Program', 'Ariyalur', '2026-07-13 14:41:08', 'pending'),
(956, 'Afiya Hussain', '9991082666', 'hussainsania717@gmail.com', 'Foundation Batch for 12th Pass', 'Haryana', '2026-07-15 11:47:55', 'pending'),
(960, 'Iram Fatima', '9027024834', 'mdfarhan.cregroup@gmail.com', 'Coaching Program', 'Rampur Uttar pradesh', '2026-07-19 02:53:32', 'approved'),
(962, 'Aarzoo Hayat', '9693980531', 'aarzoohayat784@gmail.com', 'Coaching Program', 'Siwan', '2026-07-19 15:50:29', 'pending'),
(963, 'NIKITA', '9045915333', 'nikitakumar5190@gmail.com', 'Coaching Program', 'MUZAFFARNAGAR, UTTAR PRADESH', '2026-07-20 11:41:23', 'approved'),
(964, 'Ruksana Ali', '7455084698', 'aliruksana9917@gmail.com', 'Coaching Program', 'Ghaziabad', '2026-07-21 15:37:06', 'pending'),
(965, 'Mohd Salim Raza', '6397131215', 's.r.barkati143@gmail.com', 'Coaching Program', 'Puranpur, UP', '2026-07-22 14:05:46', 'pending'),
(966, 'Parvez Alam', '8265863501', 'parvezalam8265@gmail.com', 'Coaching Program', 'NAGINA', '2026-07-22 17:50:16', 'pending'),
(967, 'Aqib Hasan', '9759900277', 'aqibhasan185@gmail.com', 'Coaching Program', 'Amroha Uttar Pradesh', '2026-07-24 05:03:18', 'pending'),
(970, 'Zainul Hasan', '8218957252', 'h.mustafazainul@gmail.com', 'Coaching Program', 'Aligarh, Uttar Pradesh', '2026-07-24 12:42:30', 'approved');

-- --------------------------------------------------------

--
-- Table structure for table `courses`
--

CREATE TABLE `courses` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) DEFAULT 0.00,
  `duration` varchar(100) DEFAULT NULL,
  `registration` decimal(10,2) DEFAULT NULL,
  `badge` varchar(100) DEFAULT NULL,
  `badge_color` varchar(100) DEFAULT 'bg-green-500',
  `border_color` varchar(100) DEFAULT 'border-green-200',
  `icon_bg` varchar(100) DEFAULT 'bg-green-100',
  `icon_color` varchar(100) DEFAULT 'text-green-600',
  `title_color` varchar(100) DEFAULT 'text-green-700',
  `button_text` varchar(255) DEFAULT NULL,
  `button_color` varchar(100) DEFAULT 'bg-green-600 hover:bg-green-700',
  `is_popular` tinyint(1) DEFAULT 0,
  `status` enum('draft','active','inactive') DEFAULT 'draft',
  `features` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`features`)),
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `title`, `subtitle`, `description`, `price`, `duration`, `registration`, `badge`, `badge_color`, `border_color`, `icon_bg`, `icon_color`, `title_color`, `button_text`, `button_color`, `is_popular`, `status`, `features`, `created_at`, `updated_at`) VALUES
(7, 'Coaching Program ', 'Prelims + Mains', 'One-time Registration After Selection Based on Entrance: ₹ 1000', 300.00, 'Limited Seats', NULL, 'MOST POPULAR', 'bg-green-500', 'border-green-200', 'bg-green-100', 'text-green-600', 'text-green-700', 'Grab This Opportunity', 'bg-green-600 hover:bg-green-700', 1, 'active', '[\"Complete Test Series\",\"Expert Faculty Classes\",\"Doubt Clearing Sessions\"]', '2025-08-10 11:22:48', '2026-07-18 13:47:08');

-- --------------------------------------------------------

--
-- Table structure for table `gallery_images`
--

CREATE TABLE `gallery_images` (
  `id` int(11) NOT NULL,
  `src` varchar(255) NOT NULL,
  `alt` varchar(255) NOT NULL,
  `category` enum('facilities','hostel','events') DEFAULT 'facilities',
  `title` varchar(255) DEFAULT NULL,
  `order_index` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `gallery_images`
--

INSERT INTO `gallery_images` (`id`, `src`, `alt`, `category`, `title`, `order_index`, `created_at`) VALUES
(13, '/uploads/gallery/1754850406330-qch4lrsg78c.jpg', 'Events', 'events', 'Events', 18, '2025-08-10 18:26:47'),
(14, '/uploads/gallery/1754850406398-jt1d006nifl.jpg', 'Events', 'events', 'Events', 19, '2025-08-10 18:26:47'),
(17, '/uploads/gallery/1754850455440-9wriia49su.jpg', 'Hostel Image', 'hostel', 'Hostel', 20, '2025-08-10 18:27:36'),
(18, '/uploads/gallery/1754850455501-a1qoi6dsnok.jpg', 'Hostel Image', 'hostel', 'Hostel', 21, '2025-08-10 18:27:36'),
(19, '/uploads/gallery/1754850455563-301hqr65f9k.jpg', 'Hostel Image', 'hostel', 'Hostel', 22, '2025-08-10 18:27:36'),
(20, '/uploads/gallery/1754850455622-ifm26nwtub.jpg', 'Hostel Image', 'hostel', 'Hostel', 23, '2025-08-10 18:27:36'),
(21, '/uploads/gallery/1754850455684-mzfl4gh47dg.jpg', 'Hostel Image', 'hostel', 'Hostel', 24, '2025-08-10 18:27:36'),
(22, '/uploads/gallery/1754850496742-ug551p7c63.jpg', 'Classroom image', 'events', 'Event', 20, '2025-08-10 18:28:18'),
(24, '/uploads/gallery/1765704285708-rez2lz33rde.jpeg', 'city ias orientation', 'events', NULL, 0, '2025-12-14 09:24:45'),
(25, '/uploads/gallery/693ead3943637_3b547c05.jpeg', 'Gallery Image', 'events', NULL, 1, '2025-12-14 12:27:37'),
(26, '/uploads/gallery/693eb3dba001a_fbdd8b63.jpeg', 'citi ias academy', 'events', NULL, 2, '2025-12-14 12:55:56'),
(28, '/uploads/gallery/693eb3ddc7c3b_b6248ced.jpeg', 'citi ias academy', 'events', NULL, 3, '2025-12-14 12:55:58'),
(29, '/uploads/gallery/693eb3dea618c_47d946a2.jpeg', 'citi ias academy', 'events', NULL, 4, '2025-12-14 12:55:58'),
(30, '/uploads/gallery/693eb3df84079_1861dab8.jpeg', 'citi ias academy', 'events', NULL, 5, '2025-12-14 12:55:59'),
(31, '/uploads/gallery/693eb3e062729_67a19377.jpeg', 'citi ias academy', 'events', NULL, 6, '2025-12-14 12:56:00'),
(32, '/uploads/gallery/693eb3e1404b3_b35aeeb1.jpeg', 'citi ias academy', 'events', NULL, 7, '2025-12-14 12:56:01'),
(33, '/uploads/gallery/693eb3e21e4b5_f3b4b162.jpeg', 'citi ias academy', 'events', NULL, 8, '2025-12-14 12:56:02'),
(34, '/uploads/gallery/693eb3e2f124d_8da2e490.jpeg', 'citi ias academy', 'events', NULL, 9, '2025-12-14 12:56:03'),
(35, '/uploads/gallery/693eb3e3cfb23_c349900e.jpeg', 'citi ias academy', 'events', NULL, 10, '2025-12-14 12:56:04'),
(36, '/uploads/gallery/693eb3e4ae1c5_61d99632.jpeg', 'citi ias academy', 'events', NULL, 11, '2025-12-14 12:56:04'),
(37, '/uploads/gallery/693eb3e55da58_95c6d767.jpeg', 'citi ias academy', 'events', NULL, 12, '2025-12-14 12:56:05'),
(38, '/uploads/gallery/693eb3e63dfe9_65835328.jpeg', 'citi ias academy', 'events', NULL, 13, '2025-12-14 12:56:06'),
(39, '/uploads/gallery/693eb3e71df41_eace9bb7.jpeg', 'citi ias academy', 'events', NULL, 14, '2025-12-14 12:56:07'),
(40, '/uploads/gallery/693eb3e7f3160_3327a458.jpeg', 'citi ias academy', 'events', NULL, 15, '2025-12-14 12:56:08'),
(41, '/uploads/gallery/693eb3e8d3da4_d8ebf795.jpeg', 'citi ias academy', 'events', NULL, 16, '2025-12-14 12:56:09'),
(42, '/uploads/gallery/693eb3e9b367b_6ab232f5.jpeg', 'citi ias academy', 'events', NULL, 17, '2025-12-14 12:56:09');

-- --------------------------------------------------------

--
-- Table structure for table `important_dates`
--

CREATE TABLE `important_dates` (
  `id` int(11) NOT NULL,
  `icon` varchar(50) NOT NULL,
  `title` varchar(100) NOT NULL,
  `date_text` varchar(100) NOT NULL,
  `year_text` varchar(100) NOT NULL,
  `order_index` int(11) DEFAULT 0,
  `active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `application_id` int(11) NOT NULL,
  `razorpay_order_id` varchar(255) NOT NULL,
  `razorpay_payment_id` varchar(255) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `currency` varchar(10) DEFAULT 'INR',
  `status` enum('pending','completed','failed') DEFAULT 'completed',
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `application_id`, `razorpay_order_id`, `razorpay_payment_id`, `amount`, `currency`, `status`, `created_at`) VALUES
(8, 54, 'order_R5hliA3o522WVy', 'pay_R5hnr4CtHsWtvG', 0.00, 'INR', 'completed', '2025-08-15 18:15:38'),
(9, 59, 'order_R5yJUq56TTYAz3', 'pay_R5yL2ujCao9rk0', 0.00, 'INR', 'completed', '2025-08-16 10:26:09'),
(10, 65, 'order_R6MTgkl0cDQxUb', 'pay_R6NfTLb0xXXP8z', 0.00, 'INR', 'completed', '2025-08-17 11:12:40'),
(11, 69, 'order_R6mQvO8mgdnhBL', 'pay_R6mRBlJ5U3Yqki', 0.00, 'INR', 'completed', '2025-08-18 11:26:39'),
(12, 71, 'order_R78pGMGeFPQrjh', 'pay_R78qjGLAX6lJXX', 0.00, 'INR', 'completed', '2025-08-19 09:22:02'),
(13, 93, 'order_R7JiJvPavgBJkw', 'pay_R7JoKLPkqNriYV', 0.00, 'INR', 'completed', '2025-08-19 20:05:47'),
(14, 102, 'order_R7T7od1qz0lGLP', 'pay_R7T9UHsbFP76aG', 0.00, 'INR', 'completed', '2025-08-20 05:16:09'),
(15, 116, 'order_R7X79MOb2rXJys', 'pay_R7X7e9shniv9wM', 0.00, 'INR', 'completed', '2025-08-20 09:06:55'),
(16, 118, 'order_R7Xv6V5GL6ekXx', 'pay_R7XvMjLMAlkKRI', 0.00, 'INR', 'completed', '2025-08-20 09:53:41'),
(17, 152, 'order_R82jyX2BIFaDDw', 'pay_R82kJniZLA78Aw', 0.00, 'INR', 'completed', '2025-08-21 16:02:27'),
(18, 143, 'order_R8Kf2LAGb1JbVy', 'pay_R8KhrKnz8rj3Lk', 0.00, 'INR', 'completed', '2025-08-22 09:37:04'),
(19, 164, 'order_R8jysu3F1mW0ul', 'pay_R8jzgdRwYEPiU2', 0.00, 'INR', 'completed', '2025-08-23 10:20:49'),
(20, 107, 'order_R8kutCF66H2Mut', 'pay_R8kvZiRAKwU7ut', 0.00, 'INR', 'completed', '2025-08-23 11:17:01'),
(21, 171, 'order_RAhs1iLiSzswqo', 'pay_RAhw6ivIObCbJp', 0.00, 'INR', 'completed', '2025-08-28 09:38:19'),
(22, 178, 'order_RD0kSPYG6PGtTM', 'pay_RD0ky7uGdqhUaO', 0.00, 'INR', 'completed', '2025-09-03 05:20:43'),
(23, 195, 'order_RGLHMykrxgsqqj', 'pay_RGLIg7L3MmdeyT', 0.00, 'INR', 'completed', '2025-09-11 15:23:38'),
(24, 203, 'order_RGLMOU49Gzo97Z', 'pay_RGLMoV1ASwaR7d', 0.00, 'INR', 'completed', '2025-09-11 15:27:59'),
(25, 229, 'order_RGM742ozs1EURd', 'pay_RGM7BQKIG5l9Bu', 0.00, 'INR', 'completed', '2025-09-11 16:11:30'),
(26, 232, 'order_RGMBtUVmBmWnUj', 'pay_RGME7Zw4MHsckH', 0.00, 'INR', 'completed', '2025-09-11 16:17:55'),
(27, 247, 'order_RGNGZNpSfw88he', 'pay_RGNHSX6dY0603S', 0.00, 'INR', 'completed', '2025-09-11 17:19:59'),
(28, 249, 'order_RGNO1aXoeJ08QV', 'pay_RGNPLiOAwcR7rQ', 0.00, 'INR', 'completed', '2025-09-11 17:27:14'),
(29, 252, 'order_RGNif8ijKJrK70', 'pay_RGNj3qIb7Izwan', 0.00, 'INR', 'completed', '2025-09-11 17:46:16'),
(30, 264, 'order_RGOjJ9fKL6KBSY', 'pay_RGOkHCXGZ2wzX6', 0.00, 'INR', 'completed', '2025-09-11 18:45:59'),
(31, 284, 'order_RGaGH7ebsncLW2', 'pay_RGaHJeBBpjQ32D', 0.00, 'INR', 'completed', '2025-09-12 06:02:38'),
(32, 288, 'order_RGaymkrgwSTq83', 'pay_RGb0M0JT4rmzC9', 0.00, 'INR', 'completed', '2025-09-12 06:45:53'),
(33, 292, 'order_RGb6g5CyRIewex', 'pay_RGb91qcivokCl1', 0.00, 'INR', 'completed', '2025-09-12 06:53:58'),
(34, 295, 'order_RGdGHrZq6B163a', 'pay_RGdHUxGDur3Rgu', 0.00, 'INR', 'completed', '2025-09-12 08:58:53'),
(35, 298, 'order_RGehmbNjvF3QHn', 'pay_RGejS9hxCyQ9Rk', 0.00, 'INR', 'completed', '2025-09-12 10:24:03'),
(36, 306, 'order_RGggGePDAa4vzK', 'pay_RGggtCZQTO0FM8', 0.00, 'INR', 'completed', '2025-09-12 12:19:03'),
(37, 311, 'order_RGh4EywYGwoGxj', 'pay_RGh5GXGoOTDsqy', 0.00, 'INR', 'completed', '2025-09-12 12:43:25'),
(38, 313, 'order_RGhDBCsyuI8vcv', 'pay_RGhE86IcLdrSe8', 0.00, 'INR', 'completed', '2025-09-12 12:50:28'),
(39, 321, 'order_RGiazguv1xPtxl', 'pay_RGidjCj3VvBGXJ', 0.00, 'INR', 'completed', '2025-09-12 14:13:24'),
(40, 325, 'order_RGk1BgZ31BJDEG', 'pay_RGk2HH9lXKmXgN', 0.00, 'INR', 'completed', '2025-09-12 15:35:22'),
(41, 326, 'order_RGkFtLJSJpzYvc', 'pay_RGkGkGK1VfMr5b', 0.00, 'INR', 'completed', '2025-09-12 15:49:06'),
(42, 332, 'order_RGltoTNrIrRWmW', 'pay_RGluOO0AoAOJcs', 0.00, 'INR', 'completed', '2025-09-12 17:25:51'),
(43, 367, 'order_RH10WJX7aTnobI', 'pay_RH139iC1RsToAx', 0.00, 'INR', 'completed', '2025-09-13 08:13:57'),
(44, 396, 'order_RHCNDPIpXGH4o4', 'pay_RHCOlFOOsMVpo4', 0.00, 'INR', 'completed', '2025-09-13 19:20:32'),
(45, 397, 'order_RHDYICLihgAkBG', 'pay_RHDZz1s7yrg8pt', 0.00, 'INR', 'completed', '2025-09-13 20:29:50'),
(46, 430, 'order_RHU7TxJY7X2BS6', 'pay_RHU7uMJEa8XuTO', 0.00, 'INR', 'completed', '2025-09-14 12:40:32'),
(47, 440, 'order_RHZw2d9lTeImwh', 'pay_RHZwk95DAwjh7T', 0.00, 'INR', 'completed', '2025-09-14 18:22:07'),
(48, 441, 'order_RHgf5aZZvM5Bg3', 'pay_RHggb3QhpuUZ7p', 0.00, 'INR', 'completed', '2025-09-15 00:58:03'),
(49, 394, 'order_RHkQheA87gYqXq', 'pay_RHkRTaFybIGseW', 0.00, 'INR', 'completed', '2025-09-15 04:40:00'),
(50, 450, 'order_RHlD700caBO5TO', 'pay_RHlKfpZSHbaCze', 0.00, 'INR', 'completed', '2025-09-15 05:32:13'),
(51, 461, 'order_RHoSS5qla1dhhc', 'pay_RHoT9mczGeZp9B', 0.00, 'INR', 'completed', '2025-09-15 08:34:32'),
(52, 499, 'order_RIAB2T20uOcpPH', 'pay_RIABdhFUNoTUFz', 0.00, 'INR', 'completed', '2025-09-16 05:49:15'),
(53, 502, 'order_RIALfrjDrNWD6H', 'pay_RIANedJKLeW5LC', 0.00, 'INR', 'completed', '2025-09-16 06:00:36'),
(54, 508, 'order_RICA42WDq6tdEJ', 'pay_RICBLX3Bm4kz6E', 0.00, 'INR', 'completed', '2025-09-16 07:46:51'),
(55, 519, 'order_RIKipSOwInmnDx', 'pay_RIKjPFnlmyi8Mj', 0.00, 'INR', 'completed', '2025-09-16 16:08:07'),
(56, 522, 'order_RILOITwk0Uox9a', 'pay_RILUHjccwEDyIa', 0.00, 'INR', 'completed', '2025-09-16 16:55:41'),
(57, 547, 'order_RIckXuafPVaLoj', 'pay_RIcmNiSYqmeZ99', 0.00, 'INR', 'completed', '2025-09-17 09:47:32'),
(58, 552, 'order_RIjhvODA9ZTfao', 'pay_RIji3fxA4lvh4w', 0.00, 'INR', 'completed', '2025-09-17 16:35:53'),
(59, 559, 'order_RJ1LOhTx44GvJy', 'pay_RJ1Mt77wl9FKEg', 0.00, 'INR', 'completed', '2025-09-18 09:53:29'),
(60, 573, 'order_RJ1eCufuCScNrU', 'pay_RJ1fIyTy1JylEv', 0.00, 'INR', 'completed', '2025-09-18 10:08:22'),
(61, 580, 'order_RJ5hcCjUjrFiNK', 'pay_RJ5iDwrnP1BfKZ', 0.00, 'INR', 'completed', '2025-09-18 14:05:36'),
(62, 581, 'order_RJ5lu8u38AUExa', 'pay_RJ5mLVpTCpZlGZ', 0.00, 'INR', 'completed', '2025-09-18 14:09:29'),
(63, 586, 'order_RJHnQW3CGFQmAG', 'pay_RJHonOpE6FzQqs', 0.00, 'INR', 'completed', '2025-09-19 01:56:31'),
(64, 588, 'order_RJKXJvTZc3jssL', 'pay_RJKY5of4BANiyp', 0.00, 'INR', 'completed', '2025-09-19 04:37:33'),
(65, 591, 'order_RJMZK9roaYH749', 'pay_RJMe0qlTMN3qkY', 0.00, 'INR', 'completed', '2025-09-19 06:41:44'),
(66, 602, 'order_RJTLnPErhO6hXH', 'pay_RJTMUhEoC25TBX', 0.00, 'INR', 'completed', '2025-09-19 13:13:40'),
(67, 199, 'order_RJZsoxTi8s2PVp', 'pay_RJZtGv2x7MibGQ', 0.00, 'INR', 'completed', '2025-09-19 19:37:27'),
(68, 608, 'order_RJmQnajft7cfhD', 'pay_RJmR5Q9kvhr1rC', 0.00, 'INR', 'completed', '2025-09-20 07:53:39'),
(69, 622, 'order_RJpUsMcvS2edG9', 'pay_RJpWDVXoPgC3qm', 0.00, 'INR', 'completed', '2025-09-20 10:54:08'),
(70, 623, 'order_RJq2A5JBGjaDyf', 'pay_RJq2Z2g84OJBKQ', 0.00, 'INR', 'completed', '2025-09-20 11:24:46'),
(71, 207, 'order_RJyCkIEmTKVbdx', 'pay_RJyD0z2VVOzRxD', 0.00, 'INR', 'completed', '2025-09-20 19:24:40'),
(72, 630, 'order_RK4WHacFilzils', 'pay_RK4YXME3v7XHcD', 0.00, 'INR', 'completed', '2025-09-21 01:36:43'),
(73, 436, 'order_RK4mMrcsFQkpsD', 'pay_RK4n6FHEh4hwPc', 0.00, 'INR', 'completed', '2025-09-21 01:51:07'),
(74, 656, 'order_RKXr3APbk6nXcL', 'pay_RKXrU39Y1jv3YH', 0.00, 'INR', 'completed', '2025-09-22 06:17:22'),
(75, 661, 'order_RKZ812iZL23QOQ', 'pay_RKZ8Uq3uy4DFLq', 0.00, 'INR', 'completed', '2025-09-22 07:31:53'),
(76, 663, 'order_RKZHSV1wHnBiud', 'pay_RKZHydkDbLNH5u', 0.00, 'INR', 'completed', '2025-09-22 07:40:48'),
(77, 666, 'order_RKZr3zmnZr7N2i', 'pay_RKZrKWl1mbUVdh', 0.00, 'INR', 'completed', '2025-09-22 08:16:36'),
(78, 674, 'order_RKcBr8rqx4wmYu', 'pay_RKcCZ537hW5KsI', 0.00, 'INR', 'completed', '2025-09-22 10:31:40'),
(79, 702, 'order_RLRUypoICGKGhn', 'pay_RLRVUZ7cgZ04en', 0.00, 'INR', 'completed', '2025-09-24 12:42:47'),
(80, 704, 'order_RLh3dSRgKyZ3qd', 'pay_RLh6NimjL7zSQy', 0.00, 'INR', 'completed', '2025-09-25 03:58:40'),
(81, 727, 'order_RNgSkOftV6xENv', 'pay_RNgTNLV4Sr8vtI', 0.00, 'INR', 'completed', '2025-09-30 04:39:20'),
(83, 750, 'order_RQpLVSsrAjNgMO', 'pay_RQpM0eNhcU6lHH', 0.00, 'INR', 'completed', '2025-10-08 03:18:07'),
(84, 762, 'order_RakzHx3qrfNgcG', 'pay_RakzXH47ftEeAQ', 0.00, 'INR', 'completed', '2025-11-02 05:31:41'),
(85, 814, 'order_RsZIhQD2xnPuKX', 'pay_RsZJoENPw3TUOb', 0.00, 'INR', 'completed', '2025-12-17 05:49:09'),
(86, 844, 'order_SUHHWBSMLdv7At', 'pay_SUHKLzL6PFNULi', 0.00, 'INR', 'completed', '2026-03-22 12:54:46'),
(87, 852, 'order_SZNa9NIIpbLyeW', 'pay_SZNaURhpr4epJ2', 0.00, 'INR', 'completed', '2026-04-04 10:17:11'),
(88, 859, 'order_SZjowHNS2Wx9xp', 'pay_SZjpOzYuvRuSHG', 0.00, 'INR', 'completed', '2026-04-05 08:02:18'),
(89, 929, 'order_TCZXKaph6HpXOb', 'pay_TCZXRRlW1FBkHz', 0.00, 'INR', 'completed', '2026-07-12 11:19:48'),
(90, 960, 'order_TFG6yvG5B12Pnz', 'pay_TFG7IJA6fH3SWC', 0.00, 'INR', 'completed', '2026-07-19 06:17:50'),
(91, 963, 'order_TFkGftAStUKSeW', 'pay_TFkHJiDaWK6G1W', 0.00, 'INR', 'completed', '2026-07-20 11:46:47'),
(92, 970, 'order_THLPMOSytrrsSJ', 'pay_THLPR4sHx4RRmZ', 0.00, 'INR', 'completed', '2026-07-24 12:45:19');

-- --------------------------------------------------------

--
-- Table structure for table `urgency_banner`
--

CREATE TABLE `urgency_banner` (
  `id` int(11) NOT NULL,
  `title` varchar(200) NOT NULL,
  `subtitle` varchar(300) NOT NULL,
  `batch_start_date` date NOT NULL,
  `available_seats` int(11) DEFAULT 50,
  `active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `urgency_banner`
--

INSERT INTO `urgency_banner` (`id`, `title`, `subtitle`, `batch_start_date`, `available_seats`, `active`, `created_at`, `updated_at`) VALUES
(1, '⏰ Don\'t Wait! Seats Filling Fast', 'Batch starts {date} - Only {seats} seats available', '2025-08-31', 50, 0, '2025-08-10 07:33:55', '2025-08-10 08:00:34'),
(2, '⏰ Don\'t Wait! Applications Closing Soon!', 'Batch starts on {date} - Only {seats} seats available', '2026-08-15', 100, 1, '2025-08-10 08:00:34', '2026-07-11 05:54:29');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `applications`
--
ALTER TABLE `applications`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_course_phone` (`course`,`phone`),
  ADD UNIQUE KEY `unique_course_email` (`course`,`email`);

--
-- Indexes for table `courses`
--
ALTER TABLE `courses`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `gallery_images`
--
ALTER TABLE `gallery_images`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `important_dates`
--
ALTER TABLE `important_dates`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `application_id` (`application_id`);

--
-- Indexes for table `urgency_banner`
--
ALTER TABLE `urgency_banner`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `applications`
--
ALTER TABLE `applications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=971;

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `gallery_images`
--
ALTER TABLE `gallery_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=43;

--
-- AUTO_INCREMENT for table `important_dates`
--
ALTER TABLE `important_dates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=93;

--
-- AUTO_INCREMENT for table `urgency_banner`
--
ALTER TABLE `urgency_banner`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`application_id`) REFERENCES `applications` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
